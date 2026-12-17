import "./Dejavnost.css";

export default function Dejavnost() {
  const dejavnosti = [
    "Predelave vozil",
    "Obnova avtomobilov",
    "Avtomobilska mehanika",
    "Urejanje zunanjosti vozil",
    "Projektni avtomobili",
  ];

  return (
    <main className="dejavnost">
      <h1>Nasa dejavnost</h1>

      <div className="dejavnost-uvod">
        <img
          src="/images/hondihh.png"
          alt="Honda projekt"
        />

        <div>
          <h2>Avtomobili so nasa strast</h2>
          <p>
            Ukvarjamo se s predelavami in obnovami starejsih avtomobilov.
            Vsak projekt je za nas nova izkusnja in izziv.
          </p>
        </div>
      </div>

      <div className="dejavnost-kartice">
        {dejavnosti.map((dejavnost, index) => (
          <div className="kartica" key={index}>
            <h3>{dejavnost}</h3>
          </div>
        ))}
      </div>
    </main>
  );
}