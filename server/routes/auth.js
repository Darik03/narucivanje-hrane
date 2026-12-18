import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { ime, email, lozinka } = req.body ?? {};

  if (![ime, email, lozinka].every((v) => typeof v === "string" && v.trim())) {
    return res.status(400).json({ poruka: "Ime, email i lozinka su obavezni" });
  }
  if (lozinka.length < 8) {
    return res.status(400).json({ poruka: "Lozinka mora imati bar 8 karaktera" });
  }

  try {
    const hash = await bcrypt.hash(lozinka, 10);
    const user = await User.create({ ime, email, lozinka: hash });
    res.status(201).json({ id: user._id, ime: user.ime, email: user.email });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ poruka: "Email je već registrovan" });
    }
    console.error(err);
    res.status(500).json({ poruka: "Greška na serveru" });
  }
});

export default router;