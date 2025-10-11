import mongoose from "mongoose";

// User schema
const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    phone: { type: String },
    role: { type: String, enum: ["user", "host"], default: "user" }
  },
  { timestamps: true } // adds createdAt & updatedAt automatically
);

// Export model
const User = mongoose.model("User", userSchema);
export default User;
