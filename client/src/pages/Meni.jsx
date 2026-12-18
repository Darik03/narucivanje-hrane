import { useEffect, useState } from "react";
import { api } from "../api";
 
function Meni() {
  const [jela, setJela] = useState([]);
  const [greska, setGreska] = useState("");
 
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
          </li>
        ))}
      </ul>
    </section>
  );
}
 
export default Meni;