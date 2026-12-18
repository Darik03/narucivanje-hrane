import { Link, Route, Routes } from "react-router-dom";
import { useKorpa } from "./KorpaContext";
import Meni from "./pages/Meni";
import Korpa from "./pages/Korpa";

function App() {
  const { brojKomada } = useKorpa();

  return (
    <>
      <nav>
        <Link to="/">Meni</Link> | <Link id="link-korpa" to="/korpa">Korpa ({brojKomada})</Link> |{" "}
        <Link to="/prijava">Prijava</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Meni />} />
          <Route path="/korpa" element={<Korpa />} />
          <Route path="*" element={<p>Stranica joÅ¡ ne postoji.</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;