import "dotenv/config";
import express from "express";
import { poveziBazu } from "./db.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

poveziBazu()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server radi na portu ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Greška pri povezivanju sa bazom:", err.message);
    process.exit(1);
  });