import "dotenv/config";
import mongoose from "mongoose";
import Jelo from "./models/Jelo.js";

const jela = [
  { naziv: "Pica Margarita", opis: "Pelat, mocarela, bosiljak", cena: 950, kategorija: "Pice" },
  { naziv: "Pica Kapričoza", opis: "Pelat, šunka, pečurke, kačkavalj", cena: 1100, kategorija: "Pice" },
  { naziv: "Pljeskavica", opis: "250 g, sa lukom i lepinjom", cena: 790, kategorija: "Roštilj" },
  { naziv: "Ćevapi", opis: "10 komada, sa lukom i lepinjom", cena: 850, kategorija: "Roštilj" },
  { naziv: "Piletina na žaru", opis: "Pileći file 300 g", cena: 890, kategorija: "Roštilj" },
  { naziv: "Cezar salata", opis: "Piletina, zelena salata, parmezan, kruton", cena: 720, kategorija: "Salate" },
  { naziv: "Šopska salata", opis: "Paradajz, krastavac, paprika, sir", cena: 450, kategorija: "Salate" },
  { naziv: "Pomfrit", opis: "Porcija 200 g", cena: 320, kategorija: "Prilozi" },
  { naziv: "Pohovani kačkavalj", opis: "Sa tartar sosom", cena: 650, kategorija: "Prilozi" },
  { naziv: "Palačinke sa nutelom", opis: "Dve palačinke", cena: 420, kategorija: "Dezerti" },
  { naziv: "Čizkejk", opis: "Sa šumskim voćem", cena: 480, kategorija: "Dezerti" },
  { naziv: "Limunada", opis: "0,5 l", cena: 250, kategorija: "Pića" },
  { naziv: "Coca-Cola", opis: "0,33 l", cena: 220, kategorija: "Pića" },
];

await mongoose.connect(process.env.MONGODB_URI);
await Jelo.deleteMany({});
await Jelo.insertMany(jela);
console.log(`Ubačeno ${jela.length} jela`);
await mongoose.disconnect();