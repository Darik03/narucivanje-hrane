import { createContext, useContext, useState } from "react";
import { api } from "./api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [korisnik, setKorisnik] = useState(() =>
    JSON.parse(localStorage.getItem("korisnik") ?? "null")
  );

  async function prijava(email, lozinka) {
    const odgovor = await api("/auth/login", { metoda: "POST", telo: { email, lozinka } });
    localStorage.setItem("token", odgovor.token);
    localStorage.setItem("korisnik", JSON.stringify(odgovor.korisnik));
    setKorisnik(odgovor.korisnik);
  }

  function odjava() {
    localStorage.removeItem("token");
    localStorage.removeItem("korisnik");
    setKorisnik(null);
  }

  return (
    <AuthContext.Provider value={{ korisnik, prijava, odjava }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
