import { Link } from "react-router-dom";
import { useKorpa } from "../KorpaContext";
import SlikaJela from "../SlikaJela";

function Korpa() {
  const { stavke, promeniKolicinu, ukloni, isprazni, ukupno } = useKorpa();

  if (stavke.length === 0) {
    return (
      <section className="prazno">
        <h2>Korpa</h2>
        <p id="korpa-prazna">Korpa je prazna.</p>
        <Link to="/" className="dugme">
          Nazad na meni
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2>Korpa</h2>
      <div className="korpa-raspored">
        <ul className="korpa-stavke">
          {stavke.map((s) => (
            <li key={s.jeloId} className="korpa-stavka">
              <SlikaJela naziv={s.naziv} className="korpa-slika" />
              <div className="korpa-info">
                <strong>{s.naziv}</strong>
                <span>{s.cena} din</span>
              </div>
              <div className="kolicina-kontrola">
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
              </div>
              <span className="korpa-zbir">{s.cena * s.kolicina} din</span>
              <button id={`ukloni-${s.jeloId}`} className="dugme-tekst" onClick={() => ukloni(s.jeloId)}>
                Ukloni
              </button>
            </li>
          ))}
        </ul>
        <aside className="korpa-rezime">
          <h3>Pregled porudžbine</h3>
          <p id="korpa-ukupno">
            Ukupno: <strong>{ukupno} din</strong>
          </p>
          <Link id="nastavi-na-porucivanje" className="dugme" to="/porucivanje">
            Nastavi na poručivanje
          </Link>
          <button id="isprazni-korpu" className="dugme-tekst" onClick={isprazni}>
            Isprazni korpu
          </button>
        </aside>
      </div>
    </section>
  );
}

export default Korpa;
