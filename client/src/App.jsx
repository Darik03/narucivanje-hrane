import { Link, Route, Routes } from "react-router-dom";
import Meni from "./pages/Meni";

function App() {
  return (
    <>
      <nav>
        <Link to="/">Meni</Link> | <Link to="/korpa">Korpa</Link> | <Link to="/prijava">Prijava</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Meni />} />
          <Route path="*" element={<p>Stranica još ne postoji.</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;