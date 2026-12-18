import jwt from "jsonwebtoken";

export function zahtevajPrijavu(req, res, next) {
  const [tip, token] = (req.headers.authorization ?? "").split(" ");
  if (tip !== "Bearer" || !token) {
    return res.status(401).json({ poruka: "Niste prijavljeni" });
  }
  try {
    req.korisnik = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ poruka: "Token nije ispravan ili je istekao" });
  }
}

export function samoAdmin(req, res, next) {
  if (req.korisnik?.uloga !== "admin") {
    return res.status(403).json({ poruka: "Samo admin ima pristup" });
  }
  next();
}