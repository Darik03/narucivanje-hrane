import { Link, useLocation } from "react-router-dom";

function Potvrda() {
  const porudzbina = useLocation().state;

  if (!porudzbina) {
    return (
      <section>
        <p>
          Nema porudžbine za prikaz. <Link to="/">Nazad na meni</Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <h2 id="potvrda-broj">Vaša porudžbina je: {porudzbina.brojPorudzbine}</h2>
      <ul>
        {porudzbina.stavke.map((s) => (
          <li key={s.jelo}>
            {s.naziv} × {s.kolicina} = {s.cena * s.kolicina} din
          </li>
        ))}
      </ul>
      <p id="potvrda-ukupno">
        <strong>Ukupno: {porudzbina.ukupno} din</strong>
      </p>
      <p>
        Način plaćanja: {porudzbina.nacinPlacanja === "kartica" ? "karticom" : "na kasi"}
      </p>
      <p>
        <Link to="/moje-porudzbine">Moje porudžbine</Link> | <Link to="/">Nazad na meni</Link>
      </p>
    </section>
  );
}

export default Potvrda;
