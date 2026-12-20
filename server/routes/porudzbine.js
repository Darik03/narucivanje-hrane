import express from "express";
import mongoose from "mongoose";
import Jelo from "../models/Jelo.js";
import Porudzbina from "../models/Porudzbina.js";
import { samoAdmin, zahtevajPrijavu } from "../middleware/auth.js";

const router = express.Router();

router.post("/", zahtevajPrijavu, async (req, res) => {
  const { stavke, nacinPlacanja } = req.body ?? {};

  if (!Array.isArray(stavke) || stavke.length === 0) {
    return res.status(400).json({ poruka: "Korpa je prazna" });
  }
  if (!["kasa", "kartica"].includes(nacinPlacanja)) {
    return res.status(400).json({ poruka: "Način plaćanja mora biti kasa ili kartica" });
  }
  const ispravne = stavke.every(
    (s) => mongoose.isValidObjectId(s?.jeloId) && Number.isInteger(s?.kolicina) && s.kolicina >= 1 && s.kolicina <= 20
  );
  if (!ispravne) {
    return res.status(400).json({ poruka: "Neispravne stavke porudžbine" });
  }

  try {
    const idJela = [...new Set(stavke.map((s) => s.jeloId))];
    const jela = await Jelo.find({ _id: { $in: idJela }, dostupno: true });
    if (jela.length !== idJela.length) {
      return res.status(400).json({ poruka: "Neko jelo ne postoji ili nije dostupno" });
    }

    const jelaPoId = new Map(jela.map((j) => [j._id.toString(), j]));
    const stavkePorudzbine = stavke.map((s) => {
      const jelo = jelaPoId.get(s.jeloId);
      return { jelo: jelo._id, naziv: jelo.naziv, cena: jelo.cena, kolicina: s.kolicina };
    });
    const ukupno = stavkePorudzbine.reduce((zbir, s) => zbir + s.cena * s.kolicina, 0);

    const poslednja = await Porudzbina.findOne().sort({ brojPorudzbine: -1 });
    const brojPorudzbine = (poslednja?.brojPorudzbine ?? 1000) + 1;

    const porudzbina = await Porudzbina.create({
      brojPorudzbine,
      korisnik: req.korisnik.id,
      stavke: stavkePorudzbine,
      ukupno,
      nacinPlacanja,
    });

    res.status(201).json(porudzbina);
  } catch (err) {
    console.error(err);
    res.status(500).json({ poruka: "Greška na serveru" });
  }
});

router.get("/moje", zahtevajPrijavu, async (req, res) => {
  try {
    const porudzbine = await Porudzbina.find({ korisnik: req.korisnik.id }).sort({ createdAt: -1 });
    res.json(porudzbine);
  } catch (err) {
    console.error(err);
    res.status(500).json({ poruka: "Greška na serveru" });
  }
});

export default router;