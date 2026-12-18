import { Link, Route, Routes, useNavigate } from "react-router-dom";
import { useKorpa } from "./KorpaContext";
import { useAuth } from "./AuthContext";
import Meni from "./pages/Meni";
import Korpa from "./pages/Korpa";
import Prijava from "./pages/Prijava";
import Registracija from "./pages/Registracija";
import PromenaLozinke from "./pages/PromenaLozinke";

function App() {
  const { brojKomada } = useKorpa();
  const { korisnik, odjava } = useAuth();
  const navigate = useNavigate();

  function odjaviSe() {
    odjava();
    navigate("/");
  }

  return (
    <>
      <nav>
        <Link to="/">Meni</Link> | <Link id="link-korpa" to="/korpa">Korpa ({brojKomada})</Link> |{" "}
        {korisnik ? (
          <>
            <span id="prijavljen-korisnik">Zdravo, {korisnik.ime}</span> |{" "}
            <Link to="/promena-lozinke">Promena lozinke</Link> |{" "}
            <button id="odjava-dugme" onClick={odjaviSe}>
              Odjavi se
            </button>
          </>
        ) : (
          <>
            <Link id="link-prijava" to="/prijava">Prijava</Link> |{" "}
            <Link id="link-registracija" to="/registracija">Registracija</Link>
          </>
        )}
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Meni />} />
          <Route path="/korpa" element={<Korpa />} />
          <Route path="/prijava" element={<Prijava />} />
          <Route path="/registracija" element={<Registracija />} />
          <Route path="/promena-lozinke" element={<PromenaLozinke />} />
          <Route path="*" element={<p>Stranica joÅ¡ ne postoji.</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;