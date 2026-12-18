import { createContext, useContext, useEffect, useState } from "react";

const KorpaContext = createContext(null);

export function KorpaProvider({ children }) {
  const [stavke, setStavke] = useState(() => JSON.parse(localStorage.getItem("korpa") ?? "[]"));

  useEffect(() => {
    localStorage.setItem("korpa", JSON.stringify(stavke));
  }, [stavke]);

  function dodaj(jelo) {
    setStavke((stare) => {
      if (stare.some((s) => s.jeloId === jelo._id)) {
        return stare.map((s) =>
          s.jeloId === jelo._id ? { ...s, kolicina: Math.min(s.kolicina + 1, 20) } : s
        );
      }
      return [...stare, { jeloId: jelo._id, naziv: jelo.naziv, cena: jelo.cena, kolicina: 1 }];
    });
  }

  function promeniKolicinu(jeloId, promena) {
    setStavke((stare) =>
      stare
        .map((s) =>
          s.jeloId === jeloId ? { ...s, kolicina: Math.min(s.kolicina + promena, 20) } : s
        )
        .filter((s) => s.kolicina > 0)
    );
  }

  function ukloni(jeloId) {
    setStavke((stare) => stare.filter((s) => s.jeloId !== jeloId));
  }

  function isprazni() {
    setStavke([]);
  }

  const ukupno = stavke.reduce((zbir, s) => zbir + s.cena * s.kolicina, 0);
  const brojKomada = stavke.reduce((zbir, s) => zbir + s.kolicina, 0);

  return (
    <KorpaContext.Provider
      value={{ stavke, dodaj, promeniKolicinu, ukloni, isprazni, ukupno, brojKomada }}
    >
      {children}
    </KorpaContext.Provider>
  );
}

export function useKorpa() {
  return useContext(KorpaContext);
}