import { useEffect, useState } from "react";

function App() {
  const [jela, setJela] = useState([]);
  const [greska, setGreska] = useState("");

  useEffect(() => {
    fetch("/api/jela")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setJela)
      .catch(() => setGreska("Meni trenutno nije dostupan"));
  }, []);

  return (
    <main>
      <h1>Naručivanje hrane</h1>
      {greska && <p>{greska}</p>}
      <ul>
        {jela.map((jelo) => (
          <li key={jelo._id}>
            {jelo.naziv} – {jelo.cena} din
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;