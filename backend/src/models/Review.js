import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    hostelId: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
    name: { type: String, required: true },
    email: { type: String },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String },
    seen: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Review = mongoose.model("Review", reviewSchema);
export default Review;
