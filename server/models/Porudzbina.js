import mongoose from "mongoose";

const stavkaSchema = new mongoose.Schema(
  {
    jelo: { type: mongoose.Schema.Types.ObjectId, ref: "Jelo", required: true },
    naziv: { type: String, required: true },
    cena: { type: Number, required: true },
    kolicina: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const porudzbinaSchema = new mongoose.Schema(
  {
    brojPorudzbine: { type: Number, required: true, unique: true },
    korisnik: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    stavke: { type: [stavkaSchema], required: true },
    ukupno: { type: Number, required: true },
    nacinPlacanja: { type: String, enum: ["kasa", "kartica"], required: true },
    status: { type: String, enum: ["primljena", "u pripremi", "zavrsena"], default: "primljena" },
  },
  { timestamps: true }
);

export default mongoose.model("Porudzbina", porudzbinaSchema, "porudzbine");