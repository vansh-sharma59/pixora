import { auth } from "@clerk/nextjs/server";
import { connectDB } from "@/lib/mongodb";
import Folder from "@/models/Folder";

// CREATE folder
export async function POST(req) {
  try {
    await connectDB();

    const { userId } = await auth();

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    const folder = await Folder.create({
      name: body.name,
      userId,
      createdAt: Date.now(),
    });

    return Response.json(folder);
  } catch (error) {
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}

// GET folders
export async function GET() {
  try {
    await connectDB();

    const { userId } = await auth();

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const folders = await Folder.find({ userId });

    return Response.json(folders);
  } catch (error) {
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
