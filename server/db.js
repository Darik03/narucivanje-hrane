import mongoose from "mongoose";

export async function poveziBazu() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Povezano sa MongoDB");
}