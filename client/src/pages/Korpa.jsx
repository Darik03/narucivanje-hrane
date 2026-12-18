import { Link } from "react-router-dom";
import { useKorpa } from "../KorpaContext";

function Korpa() {
  const { stavke, promeniKolicinu, ukloni, isprazni, ukupno } = useKorpa();

  if (stavke.length === 0) {
    return (
      <section>
        <h2>Korpa</h2>
        <p id="korpa-prazna">Korpa je prazna.</p>
        <Link to="/">Nazad na meni</Link>
      </section>
    );
  }

  return (
    <section>
      <h2>Korpa</h2>
      <ul>
        {stavke.map((s) => (
          <li key={s.jeloId}>
            <strong>{s.naziv}</strong> – {s.cena} din
            <button id={`smanji-${s.jeloId}`} onClick={() => promeniKolicinu(s.jeloId, -1)}>
              -
            </button>
            <span id={`kolicina-${s.jeloId}`}>{s.kolicina}</span>
            <button
              id={`povecaj-${s.jeloId}`}
              disabled={s.kolicina >= 20}
              onClick={() => promeniKolicinu(s.jeloId, 1)}
            >
              +
            </button>
            <button id={`ukloni-${s.jeloId}`} onClick={() => ukloni(s.jeloId)}>
              Ukloni
            </button>
            <span> = {s.cena * s.kolicina} din</span>
          </li>
        ))}
      </ul>
      <p id="korpa-ukupno">
        <strong>Ukupno: {ukupno} din</strong>
      </p>
      <button id="isprazni-korpu" onClick={isprazni}>
        Isprazni korpu
      </button>
      <Link id="nastavi-na-porucivanje" to="/porucivanje">
        Nastavi na poručivanje
      </Link>
    </section>
  );
}
export default Korpa;