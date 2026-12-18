const parovi = [
  ["margarit", "margarita"],
  ["kapri", "kapricoza"],
  ["pljeskav", "pljeskavica"],
  ["cevap", "cevapi"],
  ["piletin", "piletina"],
  ["cezar", "cezar"],
  ["sops", "sopska"],
  ["pomfrit", "pomfrit"],
  ["kackavalj", "kackavalj"],
  ["palacink", "palacinke"],
  ["kejk", "cizkejk"],
  ["limunad", "limunada"],
  ["cola", "coca-cola"],
];

export function normalizuj(tekst) {
  return tekst
    .toLowerCase()
    .replace(/đ/g, "dj")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function slug(tekst) {
  return normalizuj(tekst)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function slikaJela(naziv) {
  const n = normalizuj(naziv);
  const par = parovi.find(([kljuc]) => n.includes(kljuc));
  return par ? `${import.meta.env.BASE_URL}slike/slike/${par[1]}.jpg` : null;
}
