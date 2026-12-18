import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    ime: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    lozinka: { type: String, required: true },
    uloga: { type: String, enum: ["kupac", "admin"], default: "kupac" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);