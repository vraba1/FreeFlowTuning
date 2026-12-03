
const dejavnosti = [
    {
        naslov: "Avtomobilska mehanika",
        opis: "Popravila motorjev in drugih mehanskih delov.",
        prostaMesta: 3
    },
    {
        naslov: "Vzdrževanje vozil",
        opis: "Redno vzdrževanje in pregled avtomobilov.",
        prostaMesta: 2
    },
    {
        naslov: "Avtomobilske predelave",
        opis: "Predelave in izboljšave starejših avtomobilov.",
        prostaMesta: 0
    },
    {
        naslov: "Izpušni sistemi",
        opis: "Delo na izpušnih sistemih avtomobilov.",
        prostaMesta: 1
    },
    {
        naslov: "Obnova avtomobilov",
        opis: "Obnavljanje in ohranjanje starejših vozil.",
        prostaMesta: 4
    }
];

const vsebnik = document.getElementById("kartice-dejavnosti");

dejavnosti.forEach(function(dejavnost) {

    const kartica = document.createElement("div");
    kartica.classList.add("kartica");

    const naslov = document.createElement("h3");
    naslov.textContent = dejavnost.naslov;

    const opis = document.createElement("p");
    opis.textContent = dejavnost.opis;

    const mesta = document.createElement("p");

    if (dejavnost.prostaMesta === 0) {
        mesta.textContent = "Zasedeno";
    } else {
        mesta.textContent = "Prosta mesta: " + dejavnost.prostaMesta;
    }

    kartica.appendChild(naslov);
    kartica.appendChild(opis);
    kartica.appendChild(mesta);

    vsebnik.appendChild(kartica);
});
