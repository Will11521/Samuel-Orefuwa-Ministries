import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation";
import { saveSubscription } from "@/lib/newsletter";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = newsletterSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: result.error.issues[0]?.message ?? "Invalid email" },
        { status: 422 },
      );
    }

    const { duplicated } = await saveSubscription(result.data.email.toLowerCase());

    return NextResponse.json(
      {
        message: duplicated
          ? "You are already on the list. Look out for field reports soon."
          : "Thanks for subscribing. Watch your inbox for the next field report.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "We could not process that request." },
      { status: 400 },
    );
  }
}
