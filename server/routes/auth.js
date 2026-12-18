import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { zahtevajPrijavu } from "../middleware/auth.js";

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

router.post("/login", async (req, res) => {
  const { email, lozinka } = req.body ?? {};

  if (typeof email !== "string" || typeof lozinka !== "string") {
    return res.status(400).json({ poruka: "Email i lozinka su obavezni" });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(lozinka, user.lozinka))) {
      return res.status(401).json({ poruka: "Pogrešan email ili lozinka" });
    }

    const token = jwt.sign(
      { id: user._id, uloga: user.uloga },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      korisnik: { id: user._id, ime: user.ime, email: user.email, uloga: user.uloga },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ poruka: "Greška na serveru" });
  }
});

router.put("/promena-lozinke", zahtevajPrijavu, async (req, res) => {
  const { staraLozinka, novaLozinka } = req.body ?? {};

  if (typeof staraLozinka !== "string" || typeof novaLozinka !== "string") {
    return res.status(400).json({ poruka: "Stara i nova lozinka su obavezne" });
  }
  if (novaLozinka.length < 8) {
    return res.status(400).json({ poruka: "Nova lozinka mora imati bar 8 karaktera" });
  }

  try {
    const user = await User.findById(req.korisnik.id);
    if (!user) {
      return res.status(404).json({ poruka: "Korisnik ne postoji" });
    }
    if (!(await bcrypt.compare(staraLozinka, user.lozinka))) {
      return res.status(401).json({ poruka: "Stara lozinka nije tačna" });
    }

    user.lozinka = await bcrypt.hash(novaLozinka, 10);
    await user.save();
    res.json({ poruka: "Lozinka je promenjena" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ poruka: "Greška na serveru" });
  }
});

export default router;