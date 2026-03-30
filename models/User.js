import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    default: "Anonymous",
  },

  email: {
    type: String,
    required: true,
  },

  tokenIdentifier: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },

  imageUrl: {
    type: String,
  },

  plan: {
    type: String,
    enum: ["free", "pro"],
    default: "free",
  },

  projectsUsed: {
    type: Number,
    default: 0,
  },

  exportsThisMonth: {
    type: Number,
    default: 0,
  },

  createdAt: {
    type: Number,
  },

  lastActiveAt: {
    type: Number,
  },
});

// Prevent model overwrite during hot reload
export default mongoose.models.User || mongoose.model("User", UserSchema);
