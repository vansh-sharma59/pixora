import { auth } from "@clerk/nextjs/server";
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import User from "@/models/User";

// GET single project
export async function GET(req, { params }) {
  try {
    await connectDB();

    const { userId } = await auth();
    const { id } = await params;

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const project = await Project.findById(id);

    if (!project) {
      return Response.json({ error: "Project not found" }, { status: 404 });
    }

    if (project.userId !== userId) {
      return Response.json({ error: "Forbidden" }, { status: 403 });
    }

    return Response.json(project);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}

// UPDATE project
export async function PATCH(req, { params }) {
  try {
    await connectDB();

    const { userId } = await auth();
    const { id } = await params;

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const project = await Project.findById(id);

    if (!project) {
      return Response.json({ error: "Project not found" }, { status: 404 });
    }

    if (project.userId !== userId) {
      return Response.json({ error: "Forbidden" }, { status: 403 });
    }

    Object.assign(project, body);
    project.updatedAt = Date.now();
    await project.save();

    return Response.json(project);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}

// DELETE project
export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const { userId } = await auth();
    const { id } = await params;

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const project = await Project.findById(id);

    if (!project) {
      return Response.json({ error: "Project not found" }, { status: 404 });
    }

    if (project.userId !== userId) {
      return Response.json({ error: "Forbidden" }, { status: 403 });
    }

    await project.deleteOne();

    const actualProjectCount = await Project.countDocuments({ userId });
    await User.updateOne(
      { tokenIdentifier: userId },
      { $set: { projectsUsed: actualProjectCount } },
    );

    return Response.json({ success: true, message: "Project deleted" });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
