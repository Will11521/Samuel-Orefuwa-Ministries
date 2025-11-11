import fs from "fs/promises";
import path from "path";

const DATA_DIRECTORY = path.join(process.cwd(), ".data");
const DATA_PATH = path.join(DATA_DIRECTORY, "newsletter.json");

type SubscriptionEntry = {
  email: string;
  subscribedAt: string;
};

async function ensureStore() {
  await fs.mkdir(DATA_DIRECTORY, { recursive: true });
  try {
    await fs.access(DATA_PATH);
  } catch {
    await fs.writeFile(DATA_PATH, "[]", "utf-8");
  }
}

export async function saveSubscription(email: string) {
  await ensureStore();
  const raw = await fs.readFile(DATA_PATH, "utf-8");
  const data: SubscriptionEntry[] = JSON.parse(raw || "[]");
  const exists = data.some((entry) => entry.email === email);

  if (!exists) {
    data.push({ email, subscribedAt: new Date().toISOString() });
    await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), "utf-8");
  }

  return { email, duplicated: exists };
}
