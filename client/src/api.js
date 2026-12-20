
export async function api(putanja, { metoda = "GET", telo } = {}) {
  const token = localStorage.getItem("token");
 
  const odgovor = await fetch(`/api${putanja}`, {
    method: metoda,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: telo ? JSON.stringify(telo) : undefined,
  });
 
  const podaci = await odgovor.json().catch(() => ({ poruka: "Server nije dostupan" }));
  if (!odgovor.ok) {
    throw new Error(podaci.poruka || "Greška");
  }
  return podaci;
}