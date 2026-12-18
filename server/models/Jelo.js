import mongoose from "mongoose";

const jeloSchema = new mongoose.Schema(
  {
    naziv: { type: String, required: true, trim: true },
    opis: { type: String, default: "" },
    cena: { type: Number, required: true, min: 0 },
    kategorija: { type: String, required: true },
    dostupno: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Jelo", jeloSchema);