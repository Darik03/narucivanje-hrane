import "dotenv/config";
import express from "express";
import { poveziBazu } from "./db.js";
import authRoutes from "./routes/auth.js";
import jelaRoutes from "./routes/jela.js";
import porudzbineRoutes from "./routes/porudzbine.js";

const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/jela", jelaRoutes);
app.use("/api/porudzbine", porudzbineRoutes);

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