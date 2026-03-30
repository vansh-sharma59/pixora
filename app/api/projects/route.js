import Project from "@/models/Project";
import User from "@/models/User";
import { initDB } from "@/lib/server/db";
import { getAuthUser } from "@/lib/server/auth";

// CREATE PROJECT
export async function POST(req) {
  try {
    await initDB();

    const userId = await getAuthUser();
    const body = await req.json();

    const user = await User.findOne({ tokenIdentifier: userId });

    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    const actualProjectCount = await Project.countDocuments({ userId });

    if (user.plan === "free" && actualProjectCount >= 3) {
      return Response.json(
        { error: "Free plan project limit reached" },
        { status: 403 },
      );
    }

    const project = await Project.create({
      ...body,
      userId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    await User.updateOne(
      { tokenIdentifier: userId },
      { $set: { projectsUsed: actualProjectCount + 1 } },
    );

    return Response.json(project);
  } catch (error) {
    console.error(error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// GET PROJECTS
export async function GET() {
  try {
    await initDB();

    const userId = await getAuthUser();

    const projects = await Project.find({ userId }).sort({ updatedAt: -1 });

    return Response.json(projects);
  } catch (error) {
    console.error(error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
