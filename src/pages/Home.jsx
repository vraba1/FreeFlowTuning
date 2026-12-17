import { useEffect, useState } from "react";
import "./Home.css";

export default function Home({ setStran }) {
  const [pozdrav, setPozdrav] = useState("");

  useEffect(() => {
    const ura = new Date().getHours();

    if (ura < 10) setPozdrav("Dobro jutro");
    else if (ura < 18) setPozdrav("Dober dan");
    else setPozdrav("Dober vecer");
  }, []);

  return (
    <main className="domov">
      <section className="uvod">
        <div className="uvod-vsebina">
          <h1>{pozdrav}</h1>
          <h2>Dobrodosli pri FreeFlow Tuning</h2>
          <p>
            Smo ljubitelji avtomobilov in predelav. Ukvarjamo se z
            avtomobilizmom in ustvarjanjem unikatnih projektov.
          </p>
          <button onClick={() => setStran("dejavnost")}>
            Oglej si nase delo
          </button>
        </div>

        <img
          className="uvod-slika"
          src="/images/ff-tuning-logo.png"
          alt="FreeFlow Tuning"
        />
      </section>
    </main>
  );
}