
import { useEffect, useState } from "react";
import "./Home.css";

function Home() {
  const [ura, setUra] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setUra(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const ure = ura.getHours();

  let pozdrav;

  if (ure < 12) {
    pozdrav = "Dobro jutro";
  } else if (ure < 18) {
    pozdrav = "Dober dan";
  } else {
    pozdrav = "Dober večer";
  }

  const prikazanaUra = ura.toLocaleTimeString("sl-SI");

  return (
    <main>
      <section className="pozdrav">
        <h2>{pozdrav}</h2>
        <p>{prikazanaUra}</p>
      </section>

      <section className="uvod">
        <div className="uvod-besedilo">
          <h2>Dobrodošel pri Freeflow Tuning</h2>

          <p>
            Sva dva prijatelja, ki naju povezuje zanimanje za avtomobile,
            predvsem starejše modele, njihovo vzdrževanje in predelave.
          </p>

          <p>
            Na tej strani lahko spoznaš najino delo, avtomobilske projekte
            in področja, ki naju najbolj zanimajo.
          </p>

          <a className="gumb" href="/dejavnost">
            Spoznaj najino dejavnost
          </a>
        </div>

        <div className="uvod-slika">
          <img
            src="/images/ff-tuning-logo.png"
            alt="Logotip Freeflow Tuning"
          />
        </div>
      </section>

      <section className="vsebina">
        <h2>Kdo sva?</h2>

        <p>
          Freeflow Tuning je projekt dveh prijateljev, ki ju povezuje
          zanimanje za avtomobile in avtomobilsko tehniko. V prostem času
          se ukvarjava z vzdrževanjem, popravili in izboljšavami vozil.
        </p>
      </section>

      <section className="vsebina">
        <h2>Najina strast do avtomobilov</h2>

        <div className="kartice">
          <article className="kartica">
            <h3>Avtomobilska mehanika</h3>
            <p>
              Zanimajo naju delovanje motorjev, mehanski deli,
              popravila in tehnične izboljšave avtomobilov.
            </p>
          </article>

          <article className="kartica">
            <h3>Avtomobilske predelave</h3>
            <p>
              Posebno zanimanje imava za predelave starejših vozil,
              njihov videz in izboljšanje zmogljivosti.
            </p>
          </article>
        </div>
      </section>

      <section className="vsebina">
        <h2>Komu je Freeflow Tuning namenjen?</h2>

        <p>
          Najina vsebina je namenjena ljubiteljem avtomobilov,
          predvsem starejših vozil, predelav in avtomobilske mehanike.
        </p>
      </section>

      <section className="povezave">
        <h2>Spoznaj Freeflow Tuning</h2>

        <p>
          Oglej si najino dejavnost, preberi več informacij ali stopi
          v stik z nama.
        </p>

        <p>
          <a href="/dejavnost">Naša dejavnost</a> |{" "}
          <a href="/informacije">Informacije</a> |{" "}
          <a href="/kontakt">Kontakt</a>
        </p>
      </section>
    </main>
  );
}

export default Home;
