import mongoose, { Schema } from "mongoose";

const BookingSchema = new Schema({
  experienceId: { type: Schema.Types.ObjectId, ref: "Experience", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  date: { type: Date, required: true },
  createdAt: { type: Date, default: () => new Date() }
});

export default mongoose.models.Booking || mongoose.model("Booking", BookingSchema);

