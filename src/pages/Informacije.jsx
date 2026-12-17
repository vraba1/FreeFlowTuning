import { useState } from "react";
import "./Informacije.css";

function Informacije({ setStran }) {
  const [gorivo, setGorivo] = useState("");
  const [kilometri, setKilometri] = useState("");
  const [rezultat, setRezultat] = useState("Rezultat se bo prikazal tukaj.");

  function izracunajPorabo() {
    const litri = Number(gorivo);
    const km = Number(kilometri);

    if (
      litri <= 0 ||
      km <= 0 ||
      !Number.isFinite(litri) ||
      !Number.isFinite(km) ||
      gorivo === "" ||
      kilometri === ""
    ) {
      setRezultat("Vnesi pravilne podatke.");
      return;
    }

    const poraba = (litri / km) * 100;

    setRezultat(
      `Povprečna poraba je ${poraba.toFixed(2)} l/100 km.`
    );
  }

  return (
    <>
      <section className="vsebina">
        <h2>Osnovni podatki</h2>

        <p>
          Freeflow Tuning je projekt dveh prijateljev, ki ju povezuje
          zanimanje za starejše avtomobile in avtomobilske predelave.
        </p>

        <p>
          Najina glavna področja zanimanja so avtomobilska mehanika,
          popravila in izboljšave vozil.
        </p>
      </section>

      <section className="vsebina">
        <h2>S čim se ukvarjava?</h2>

        <div className="tabela-pomik">
          <table className="tabela-podrocij">
            <caption>Pregled najinih področij zanimanja</caption>

            <thead>
              <tr>
                <th scope="col">Področje</th>
                <th scope="col">Opis</th>
                <th scope="col">Trenutno stanje</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <th scope="row">Avtomobilska mehanika</th>
                <td>Popravila in vzdrževanje avtomobilov.</td>
                <td>Aktivno zanimanje</td>
              </tr>

              <tr>
                <th scope="row">Predelave</th>
                <td>Izboljšave videza in zmogljivosti vozil.</td>
                <td>Aktivno zanimanje</td>
              </tr>

              <tr>
                <th scope="row">Starejši avtomobili</th>
                <td>Obnova in ohranjanje starejših vozil.</td>
                <td>Aktivno zanimanje</td>
              </tr>

              <tr>
                <th scope="row">Srečanja in dogodki</th>
                <td>Spremljanje avtomobilskih dogodkov.</td>
                <td>Ne organizirava dogodkov</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="vsebina">
        <h2>Lokacija in termini</h2>

        <p>
          Z avtomobili se ukvarjava v prostem času.
          Nimava uradnih odpiralnih časov ali poslovalnice.
        </p>
      </section>

      <section className="vsebina">
        <h2>Kako stopiti v stik z nama?</h2>

        <div className="druzabna-omrezja">
          <p>Najdeš naju lahko na družbenih omrežjih:</p>

          <p>
            <a
              href="https://www.instagram.com/freeflow_tuning/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </p>

          <p>
            <a
              href="https://www.facebook.com/profile.php?id=61554891731964"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </p>

          <p>
            <button className="besedilna-povezava" onClick={() => setStran("kontakt")}>
              Kontaktna stran
            </button>
          </p>
        </div>
      </section>

      <section className="vsebina">
        <h2>Kalkulator porabe goriva</h2>

        <p>
          Izračunaj povprečno porabo goriva svojega avtomobila.
        </p>

        <div className="kalkulator">
          <div className="polje">
            <label htmlFor="gorivo">Porabljeno gorivo v litrih:</label>
            <input
              type="number"
              id="gorivo"
              min="0.1"
              step="0.1"
              placeholder="Npr. 40"
              value={gorivo}
              onChange={(e) => setGorivo(e.target.value)}
            />
          </div>

          <div className="polje">
            <label htmlFor="kilometri">Prevoženi kilometri:</label>
            <input
              type="number"
              id="kilometri"
              min="1"
              step="1"
              placeholder="Npr. 500"
              value={kilometri}
              onChange={(e) => setKilometri(e.target.value)}
            />
          </div>

          <button type="button" onClick={izracunajPorabo}>
            Izračunaj porabo
          </button>

          <p id="rezultat" aria-live="polite">
            {rezultat}
          </p>
        </div>
      </section>
    </>
  );
}

export default Informacije;