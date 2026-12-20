import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";

function MojePorudzbine() {
  const [porudzbine, setPorudzbine] = useState([]);
  const [greska, setGreska] = useState("");
  const { korisnik } = useAuth();

  useEffect(() => {
    if (!korisnik) return;
    api("/porudzbine/moje")
      .then(setPorudzbine)
      .catch((err) => setGreska(err.message));
  }, [korisnik]);

  if (!korisnik) {
    return (
      <section>
        <h2>Moje porudžbine</h2>
        <p>
          Moraš biti prijavljen. <Link to="/prijava">Prijavi se</Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <h2>Moje porudžbine</h2>
      {greska && <p>{greska}</p>}
      {porudzbine.length === 0 && !greska && <p id="nema-porudzbina">Još nemaš porudžbina.</p>}
      {porudzbine.map((p) => (
        <article key={p._id} id={`porudzbina-${p.brojPorudzbine}`}>
          <h3>Porudžbina {p.brojPorudzbine}</h3>
          <p>
            {new Date(p.createdAt).toLocaleString("sr-RS")} · status: {p.status} · plaćanje:{" "}
            {p.nacinPlacanja === "kartica" ? "karticom" : "na kasi"}
          </p>
          <ul>
            {p.stavke.map((s) => (
              <li key={s.jelo}>
                {s.naziv} × {s.kolicina} = {s.cena * s.kolicina} din
              </li>
            ))}
          </ul>
          <p>
            <strong>Ukupno: {p.ukupno} din</strong>
          </p>
        </article>
      ))}
    </section>
  );
}

export default MojePorudzbine;
