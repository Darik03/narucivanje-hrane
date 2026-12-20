import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";

function Registracija() {
  const [ime, setIme] = useState("");
  const [email, setEmail] = useState("");
  const [lozinka, setLozinka] = useState("");
  const [potvrda, setPotvrda] = useState("");
  const [greska, setGreska] = useState("");
  const { prijava } = useAuth();
  const navigate = useNavigate();

  async function posalji(e) {
    e.preventDefault();
    setGreska("");
    if (lozinka !== potvrda) {
      setGreska("Lozinke se ne poklapaju");
      return;
    }
    try {
      await api("/auth/register", { metoda: "POST", telo: { ime, email, lozinka } });
      await prijava(email, lozinka);
      navigate("/");
    } catch (err) {
      setGreska(err.message);
    }
  }

  return (
    <section>
      <h2>Registracija</h2>
      <form onSubmit={posalji}>
        <p>
          <label htmlFor="reg-ime">Ime</label>
          <br />
          <input id="reg-ime" value={ime} onChange={(e) => setIme(e.target.value)} required />
        </p>
        <p>
          <label htmlFor="reg-email">Email</label>
          <br />
          <input
            id="reg-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </p>
        <p>
          <label htmlFor="reg-lozinka">Lozinka (najmanje 8 karaktera)</label>
          <br />
          <input
            id="reg-lozinka"
            type="password"
            minLength={8}
            value={lozinka}
            onChange={(e) => setLozinka(e.target.value)}
            required
          />
        </p>
        <p>
          <label htmlFor="reg-potvrda">Ponovi lozinku</label>
          <br />
          <input
            id="reg-potvrda"
            type="password"
            value={potvrda}
            onChange={(e) => setPotvrda(e.target.value)}
            required
          />
        </p>
        <button id="reg-dugme" type="submit">
          Napravi nalog
        </button>
      </form>
      {greska && <p id="reg-greska">{greska}</p>}
      <p>
        Već imaš nalog? <Link to="/prijava">Prijavi se</Link>
      </p>
    </section>
  );
}

export default Registracija;
