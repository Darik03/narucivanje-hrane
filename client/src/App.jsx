import { Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import { useKorpa } from "./KorpaContext";
import { useAuth } from "./AuthContext";
import Logo from "./Logo";
import Meni from "./pages/Meni";
import Korpa from "./pages/Korpa";
import Prijava from "./pages/Prijava";
import Registracija from "./pages/Registracija";
import PromenaLozinke from "./pages/PromenaLozinke";
import Porucivanje from "./pages/Porucivanje";
import Potvrda from "./pages/Potvrda";
import MojePorudzbine from "./pages/MojePorudzbine";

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
      <header className="zaglavlje">
        <nav>
          <Link to="/" className="logo-link" aria-label="Poruchi početna">
            <Logo />
          </Link>
          <div className="nav-linkovi">
            <NavLink to="/" end>
              Meni
            </NavLink>
            {korisnik ? (
              <>
                <NavLink id="link-moje-porudzbine" to="/moje-porudzbine">
                  Moje porudžbine
                </NavLink>
                <NavLink to="/promena-lozinke">Promena lozinke</NavLink>
                <span id="prijavljen-korisnik">Zdravo, {korisnik.ime}</span>
                <button id="odjava-dugme" className="dugme-obrub" onClick={odjaviSe}>
                  Odjavi se
                </button>
              </>
            ) : (
              <>
                <NavLink id="link-prijava" to="/prijava">
                  Prijava
                </NavLink>
                <NavLink id="link-registracija" to="/registracija">
                  Registracija
                </NavLink>
              </>
            )}
            <Link id="link-korpa" to="/korpa" className="korpa-link">
              Korpa ({brojKomada})
            </Link>
          </div>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Meni />} />
          <Route path="/korpa" element={<Korpa />} />
          <Route path="/prijava" element={<Prijava />} />
          <Route path="/registracija" element={<Registracija />} />
          <Route path="/promena-lozinke" element={<PromenaLozinke />} />
          <Route path="/porucivanje" element={<Porucivanje />} />
          <Route path="/potvrda" element={<Potvrda />} />
          <Route path="/moje-porudzbine" element={<MojePorudzbine />} />
          <Route path="*" element={<p>Stranica ne postoji.</p>} />
        </Routes>
      </main>
      <footer className="podnozje">
        <Logo />
        <p>Topla hrana, brzo poručena. Plaćanje na kasi ili karticom.</p>
        <small>© 2026 Poruchi · projekat iz Softverskog inženjerstva</small>
      </footer>
    </>
  );
}

export default App;
