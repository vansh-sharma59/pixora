import { Webhook } from "svix";
import { headers } from "next/headers";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    return Response.json({ error: "No webhook secret" }, { status: 500 });
  }

  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return Response.json({ error: "Missing svix headers" }, { status: 400 });
  }

  const payload = await req.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(WEBHOOK_SECRET);
  let evt;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    });
  } catch (err) {
    console.error("Webhook verification failed:", err);
    return Response.json({ error: "Invalid webhook" }, { status: 400 });
  }

  const eventType = evt.type;
  console.log("Clerk webhook event:", eventType);

  await connectDB();

  // user created
  if (eventType === "user.created") {
    const { id, email_addresses, first_name, last_name, image_url } = evt.data;

    await User.findOneAndUpdate(
      { tokenIdentifier: id },
      {
        tokenIdentifier: id,
        email: email_addresses[0]?.email_address || "",
        name: `${first_name || ""} ${last_name || ""}`.trim() || "Anonymous",
        imageUrl: image_url,
        plan: "free",
        projectsUsed: 0,
        exportsThisMonth: 0,
      },
      { upsert: true, new: true },
    );

    console.log(`User ${id} created`);
  }

  // user updated — sync plan from public_metadata
  if (eventType === "user.updated") {
    const { id, public_metadata } = evt.data;
    const plan = public_metadata?.plan || "free";

    await User.findOneAndUpdate(
      { tokenIdentifier: id },
      { plan },
      { new: true },
    );

    console.log(`User ${id} plan updated to: ${plan}`);
  }

  // handle all subscription events
  if (
    eventType === "subscription.updated" ||
    eventType === "subscription.created" ||
    eventType === "subscription.active"
  ) {
    const userId = evt.data?.payer?.user_id;
    const items = evt.data?.items || [];

    // find the active item to determine current plan
    const activeItem = items.find((item) => item.status === "active");
    const planSlug = activeItem?.plan?.slug || "free_user";

    // map plan slug to your DB plan value
    const plan = planSlug === "pro" ? "pro" : "free";

    if (userId) {
      await User.findOneAndUpdate(
        { tokenIdentifier: userId },
        { plan },
        { new: true },
      );
      console.log(`User ${userId} plan set to: ${plan}`);
    }
  }

  // subscription past due — downgrade to free
  if (eventType === "subscription.pastdue") {
    const userId = evt.data?.payer?.user_id;

    if (userId) {
      await User.findOneAndUpdate(
        { tokenIdentifier: userId },
        { plan: "free" },
        { new: true },
      );
      console.log(`User ${userId} downgraded to free (past due)`);
    }
  }

  // subscription item ended — check if any pro item still active
  if (eventType === "subscriptionItem.ended") {
    const userId = evt.data?.payer?.user_id;
    const planSlug = evt.data?.plan?.slug;

    if (userId && planSlug === "pro") {
      await User.findOneAndUpdate(
        { tokenIdentifier: userId },
        { plan: "free" },
        { new: true },
      );
      console.log(`User ${userId} downgraded to free (item ended)`);
    }
  }

  return Response.json({ success: true });
}
