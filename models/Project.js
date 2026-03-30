import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  userId: {
    type: String,
    required: true,
  },

  canvasState: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },

  width: Number,
  height: Number,

  originalImageUrl: String,
  currentImageUrl: String,
  thumbnailUrl: String,

  activeTransformations: String,

  backgroundRemoved: {
    type: Boolean,
    default: false,
  },

  folderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Folder",
  },

  createdAt: {
    type: Number,
    default: Date.now,
  },

  updatedAt: {
    type: Number,
    default: Date.now,
  },
});

export default mongoose.models.Project ||
  mongoose.model("Project", ProjectSchema);
