import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { useKorpa } from "../KorpaContext";
import SlikaJela from "../SlikaJela";
import { slug } from "../slike";

function Meni() {
  const [jela, setJela] = useState([]);
  const [greska, setGreska] = useState("");
  const [izabrana, setIzabrana] = useState("Sve");
  const [dodato, setDodato] = useState(null);
  const [heroSlika, setHeroSlika] = useState(true);
  const { dodaj } = useKorpa();

  useEffect(() => {
    api("/jela")
      .then(setJela)
      .catch((err) => setGreska(err.message));
  }, []);

  const kategorije = ["Sve", ...new Set(jela.map((j) => j.kategorija))];
  const prikazana = izabrana === "Sve" ? jela : jela.filter((j) => j.kategorija === izabrana);

  function dodajJelo(jelo) {
    dodaj(jelo);
    setDodato(jelo._id);
    setTimeout(() => setDodato((trenutno) => (trenutno === jelo._id ? null : trenutno)), 1200);
  }

  return (
    <>
      <section className="hero">
        <div className="hero-tekst">
          <p className="nadnaslov">Domaća kuhinja · brzo preuzimanje</p>
          <h1>
            Ukusna hrana, <em>poručena za par klikova</em>
          </h1>
          <p className="hero-opis">
            Izaberi omiljena jela, dodaj ih u korpu i odmah dobij broj porudžbine. Plaćaš na kasi
            ili karticom, kako ti odgovara.
          </p>
          <div className="hero-akcije">
            <a href="#meni" className="dugme">
              Pogledaj meni
            </a>
            <Link to="/korpa" className="dugme dugme-obrub">
              Idi u korpu
            </Link>
          </div>
          <ul className="hero-brojke">
            <li>
              <strong>{jela.length}</strong>
              <span>jela na meniju</span>
            </li>
            <li>
              <strong>{kategorije.length - 1}</strong>
              <span>kategorija</span>
            </li>
            <li>
              <strong>2</strong>
              <span>načina plaćanja</span>
            </li>
          </ul>
        </div>
        <div className="hero-slika">
          {heroSlika ? (
            <img
              src={`${import.meta.env.BASE_URL}slike/slike/hero.jpg`}
              alt="Tanjir sa jelom sa roštilja"
              onError={() => setHeroSlika(false)}
            />
          ) : (
            <SlikaJela naziv="" />
          )}
        </div>
      </section>

      <section id="meni" className="meni">
        <div className="naslov-sekcije">
          <p className="nadnaslov">Naš meni</p>
          <h2>
            Izaberi šta ti se <em>jede</em>
          </h2>
        </div>

        <div className="kategorije">
          {kategorije.map((k) => (
            <button
              key={k}
              id={`kategorija-${slug(k)}`}
              className={k === izabrana ? "tab aktivan" : "tab"}
              onClick={() => setIzabrana(k)}
            >
              {k}
            </button>
          ))}
        </div>

        {greska && <p className="poruka-greska">{greska}</p>}

        <ul className="jela-mreza">
          {prikazana.map((jelo) => (
            <li key={jelo._id} className="jelo-kartica">
              <SlikaJela naziv={jelo.naziv} className="jelo-slika" />
              <div className="jelo-telo">
                <span className="jelo-kategorija">{jelo.kategorija}</span>
                <div className="jelo-red">
                  <h3>{jelo.naziv}</h3>
                  <span className="tackice" />
                  <span className="cena">{jelo.cena} din</span>
                </div>
                <p>{jelo.opis}</p>
                <button
                  id={`dodaj-${jelo._id}`}
                  className={dodato === jelo._id ? "dodato" : ""}
                  onClick={() => dodajJelo(jelo)}
                >
                  {dodato === jelo._id ? "Dodato ✓" : "Dodaj u korpu"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default Meni;
