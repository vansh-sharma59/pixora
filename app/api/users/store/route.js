import { auth, currentUser } from "@clerk/nextjs/server"; // ✅ use auth instead of getAuth
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req) {
  try {
    await connectDB();

    const { userId } = await auth(); // ✅ await auth() instead of getAuth(req)

    if (!userId) {
      return Response.json({ error: "Not authenticated" }, { status: 401 });
    }

    const clerkUser = await currentUser(); // ✅ this was already correct

    if (!clerkUser) {
      return Response.json(
        { error: "User details not found" },
        { status: 404 },
      );
    }

    let user = await User.findOne({ tokenIdentifier: userId });

    if (user) {
      if (user.name !== clerkUser.fullName) {
        user.name = clerkUser.fullName;
        await user.save();
      }
      return Response.json(user._id);
    }

    user = await User.create({
      name: clerkUser.fullName || "Anonymous",
      email: clerkUser.emailAddresses[0]?.emailAddress || "",
      imageUrl: clerkUser.imageUrl,
      tokenIdentifier: userId,
      plan: "free",
      projectsUsed: 0,
      exportsThisMonth: 0,
      createdAt: Date.now(),
      lastActiveAt: Date.now(),
    });

    return Response.json(user._id);
  } catch (error) {
    console.error("Route Error:", error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
