import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";

function PromenaLozinke() {
  const [staraLozinka, setStaraLozinka] = useState("");
  const [novaLozinka, setNovaLozinka] = useState("");
  const [potvrda, setPotvrda] = useState("");
  const [poruka, setPoruka] = useState("");
  const [greska, setGreska] = useState("");
  const { korisnik } = useAuth();

  if (!korisnik) {
    return (
      <section>
        <h2>Promena lozinke</h2>
        <p>
          Za promenu lozinke moraš biti prijavljen. <Link to="/prijava">Prijavi se</Link>
        </p>
      </section>
    );
  }

  async function posalji(e) {
    e.preventDefault();
    setPoruka("");
    setGreska("");
    if (novaLozinka !== potvrda) {
      setGreska("Nove lozinke se ne poklapaju");
      return;
    }
    try {
      const odgovor = await api("/auth/promena-lozinke", {
        metoda: "PUT",
        telo: { staraLozinka, novaLozinka },
      });
      setPoruka(odgovor.poruka);
      setStaraLozinka("");
      setNovaLozinka("");
      setPotvrda("");
    } catch (err) {
      setGreska(err.message);
    }
  }

  return (
    <section>
      <h2>Promena lozinke</h2>
      <form onSubmit={posalji}>
        <p>
          <label htmlFor="stara-lozinka">Stara lozinka</label>
          <br />
          <input
            id="stara-lozinka"
            type="password"
            value={staraLozinka}
            onChange={(e) => setStaraLozinka(e.target.value)}
            required
          />
        </p>
        <p>
          <label htmlFor="nova-lozinka">Nova lozinka (najmanje 8 karaktera)</label>
          <br />
          <input
            id="nova-lozinka"
            type="password"
            minLength={8}
            value={novaLozinka}
            onChange={(e) => setNovaLozinka(e.target.value)}
            required
          />
        </p>
        <p>
          <label htmlFor="potvrda-lozinke">Ponovi novu lozinku</label>
          <br />
          <input
            id="potvrda-lozinke"
            type="password"
            value={potvrda}
            onChange={(e) => setPotvrda(e.target.value)}
            required
          />
        </p>
        <button id="promena-lozinke-dugme" type="submit">
          Promeni lozinku
        </button>
      </form>
      {poruka && <p id="promena-lozinke-uspeh">{poruka}</p>}
      {greska && <p id="promena-lozinke-greska">{greska}</p>}
    </section>
  );
}

export default PromenaLozinke;
