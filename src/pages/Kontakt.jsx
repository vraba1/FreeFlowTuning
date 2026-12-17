import { useState } from "react";
import "./Kontakt.css";

function Kontakt() {
  const [ime, setIme] = useState("");
  const [email, setEmail] = useState("");
  const [razlog, setRazlog] = useState("");
  const [sporocilo, setSporocilo] = useState("");

  function oddajObrazec(e) {
    e.preventDefault();
    alert("Obrazec je predstavitveni in trenutno ni povezan s strežnikom.");
  }

  return (
    <>
      <section className="vsebina">
        <h2>Kje naju lahko najdeš?</h2>

        <p>
          Najdeš naju lahko na družbenih omrežjih Instagram in Facebook.
          Tam lahko spremljaš najine avtomobilske projekte.
        </p>

        <div className="druzabna-omrezja">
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
        </div>
      </section>

      <section className="vsebina">
        <h2>Pošlji nama sporočilo</h2>

        <form className="kontaktni-obrazec" onSubmit={oddajObrazec}>
          <fieldset>
            <legend>Kontaktni obrazec</legend>

            <div className="polje">
              <label htmlFor="ime">Ime:</label>
              <input
                type="text"
                id="ime"
                name="ime"
                autoComplete="name"
                minLength="2"
                maxLength="100"
                required
                value={ime}
                onChange={(e) => setIme(e.target.value)}
              />
            </div>

            <div className="polje">
              <label htmlFor="email">E-pošta:</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                maxLength="254"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="polje">
              <label htmlFor="razlog">Razlog sporočila:</label>

              <select
                id="razlog"
                name="razlog"
                required
                value={razlog}
                onChange={(e) => setRazlog(e.target.value)}
              >
                <option value="">Izberi razlog</option>
                <option value="splošno">Splošno vprašanje</option>
                <option value="avtomobili">Avtomobili</option>
                <option value="predelave">Predelave</option>
                <option value="drugo">Drugo</option>
              </select>
            </div>

            <div className="polje">
              <label htmlFor="sporocilo">Sporočilo:</label>

              <textarea
                id="sporocilo"
                name="sporocilo"
                rows="6"
                minLength="10"
                maxLength="2000"
                required
                value={sporocilo}
                onChange={(e) => setSporocilo(e.target.value)}
              />
            </div>

            <button type="submit">Pošlji sporočilo</button>

            <p className="opomba">
              Obrazec je predstavitveni in trenutno ni povezan
              s strežniškim sistemom za pošiljanje sporočil.
            </p>
          </fieldset>
        </form>
      </section>
    </>
  );
}

export default Kontakt;