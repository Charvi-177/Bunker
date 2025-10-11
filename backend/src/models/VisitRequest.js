import mongoose from "mongoose";

const visitRequestSchema = new mongoose.Schema(
  {
    hostelId: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    date: { type: Date, required: true },
    message: { type: String },
    seen: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const VisitRequest = mongoose.model("VisitRequest", visitRequestSchema);
export default VisitRequest;
