import { describe, expect, it, vi, beforeEach } from "vitest";
import { newsletterSchema } from "@/lib/validation";

vi.mock("@/lib/newsletter", () => ({
  saveSubscription: vi.fn(async (email: string) => ({ email, duplicated: false })),
}));

// Import after mocking dependencies.
import { POST } from "@/app/api/subscribe/route";
import { saveSubscription } from "@/lib/newsletter";

const mockedSave = saveSubscription as ReturnType<typeof vi.fn>;

describe("newsletter schema", () => {
  it("accepts valid email", () => {
    const result = newsletterSchema.safeParse({ email: "person@example.com" });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = newsletterSchema.safeParse({ email: "bad" });
    expect(result.success).toBe(false);
  });
});

describe("subscribe route", () => {
  beforeEach(() => {
    mockedSave.mockClear();
  });

  it("returns 200 for valid payload", async () => {
    const request = new Request("http://localhost/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "team@example.com" }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.message).toContain("Thanks");
    expect(mockedSave).toHaveBeenCalledWith("team@example.com");
  });

  it("returns 422 for invalid payload", async () => {
    const request = new Request("http://localhost/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "bad" }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(422);
    expect(body.message).toBeTruthy();
  });
});
