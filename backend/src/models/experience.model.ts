import mongoose, { Schema } from "mongoose";

const ExperienceSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String },
  priceCents: { type: Number, default: 0 },
  createdAt: { type: Date, default: () => new Date() }
});

export default mongoose.models.Experience || mongoose.model("Experience", ExperienceSchema);

