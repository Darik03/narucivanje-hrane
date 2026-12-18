import { useEffect, useState } from "react";
import { api } from "../api";
import { useKorpa } from "../KorpaContext";

function Meni() {
  const [jela, setJela] = useState([]);
  const [greska, setGreska] = useState("");
  const { dodaj } = useKorpa();

  useEffect(() => {
    api("/jela")
      .then(setJela)
      .catch((err) => setGreska(err.message));
  }, []);

  return (
    <section>
      <h2>Meni</h2>
      {greska && <p>{greska}</p>}
      <ul>
        {jela.map((jelo) => (
          <li key={jelo._id}>
            <strong>{jelo.naziv}</strong> – {jelo.cena} din
            <br />
            <small>{jelo.kategorija} · {jelo.opis}</small>
            <br />
            <button id={`dodaj-${jelo._id}`} onClick={() => dodaj(jelo)}>
              Dodaj u korpu
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Meni;