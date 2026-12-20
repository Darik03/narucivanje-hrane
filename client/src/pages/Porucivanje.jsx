import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";
import { useKorpa } from "../KorpaContext";

function Porucivanje() {
  const [nacinPlacanja, setNacinPlacanja] = useState("kasa");
  const [greska, setGreska] = useState("");
  const [saljeSe, setSaljeSe] = useState(false);
  const { korisnik } = useAuth();
  const { stavke, ukupno, isprazni } = useKorpa();
  const navigate = useNavigate();

  if (!korisnik) {
    return (
      <section>
        <h2>Poručivanje</h2>
        <p id="porucivanje-prijava">
          Za poručivanje moraš biti prijavljen. <Link to="/prijava">Prijavi se</Link> ili{" "}
          <Link to="/registracija">napravi nalog</Link>.
        </p>
      </section>
    );
  }

  if (stavke.length === 0) {
    return (
      <section>
        <h2>Poručivanje</h2>
        <p id="porucivanje-prazna-korpa">
          Korpa je prazna. <Link to="/">Pogledaj meni</Link>
        </p>
      </section>
    );
  }

  async function poruci() {
    setGreska("");
    setSaljeSe(true);
    try {
      const porudzbina = await api("/porudzbine", {
        metoda: "POST",
        telo: {
          stavke: stavke.map((s) => ({ jeloId: s.jeloId, kolicina: s.kolicina })),
          nacinPlacanja,
        },
      });
      isprazni();
      navigate("/potvrda", { state: porudzbina });
    } catch (err) {
      setGreska(err.message);
      setSaljeSe(false);
    }
  }

  return (
    <section>
      <h2>Poručivanje</h2>
      <ul>
        {stavke.map((s) => (
          <li key={s.jeloId}>
            {s.naziv} × {s.kolicina} = {s.cena * s.kolicina} din
          </li>
        ))}
      </ul>
      <p>
        <strong>Ukupno: {ukupno} din</strong>
      </p>

      <fieldset>
        <legend>Način plaćanja</legend>
        <label>
          <input
            id="placanje-kasa"
            type="radio"
            name="placanje"
            value="kasa"
            checked={nacinPlacanja === "kasa"}
            onChange={(e) => setNacinPlacanja(e.target.value)}
          />
          Plaćanje na kasi
        </label>
        <br />
        <label>
          <input
            id="placanje-kartica"
            type="radio"
            name="placanje"
            value="kartica"
            checked={nacinPlacanja === "kartica"}
            onChange={(e) => setNacinPlacanja(e.target.value)}
          />
          Plaćanje karticom
        </label>
      </fieldset>

      <button id="poruci-dugme" onClick={poruci} disabled={saljeSe}>
        {saljeSe ? "Šalje se..." : "Poruči"}
      </button>
      {greska && <p id="porucivanje-greska">{greska}</p>}
    </section>
  );
}

export default Porucivanje;
