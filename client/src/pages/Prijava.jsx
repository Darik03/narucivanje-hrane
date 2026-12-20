import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

function Prijava() {
  const [email, setEmail] = useState("");
  const [lozinka, setLozinka] = useState("");
  const [greska, setGreska] = useState("");
  const { prijava } = useAuth();
  const navigate = useNavigate();

  async function posalji(e) {
    e.preventDefault();
    setGreska("");
    try {
      await prijava(email, lozinka);
      navigate("/");
    } catch (err) {
      setGreska(err.message);
    }
  }

  return (
    <section>
      <h2>Prijava</h2>
      <form onSubmit={posalji}>
        <p>
          <label htmlFor="login-email">Email</label>
          <br />
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </p>
        <p>
          <label htmlFor="login-lozinka">Lozinka</label>
          <br />
          <input
            id="login-lozinka"
            type="password"
            value={lozinka}
            onChange={(e) => setLozinka(e.target.value)}
            required
          />
        </p>
        <button id="login-dugme" type="submit">
          Prijavi se
        </button>
      </form>
      {greska && <p id="login-greska">{greska}</p>}
      <p>
        Nemaš nalog? <Link to="/registracija">Registruj se</Link>
      </p>
    </section>
  );
}

export default Prijava;
