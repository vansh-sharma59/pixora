import { connectDB } from "@/lib/mongodb";

export async function initDB() {
  await connectDB();
}
