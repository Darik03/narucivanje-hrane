import express from "express";
import mongoose from "mongoose";
import Jelo from "../models/Jelo.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const jela = await Jelo.find({ dostupno: true }).sort({ kategorija: 1, naziv: 1 });
    res.json(jela);
  } catch (err) {
    console.error(err);
    res.status(500).json({ poruka: "Greška na serveru" });
  }
});

router.get("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ poruka: "Jelo ne postoji" });
  }
  try {
    const jelo = await Jelo.findById(req.params.id);
    if (!jelo) {
      return res.status(404).json({ poruka: "Jelo ne postoji" });
    }
    res.json(jelo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ poruka: "Greška na serveru" });
  }
});

export default router;