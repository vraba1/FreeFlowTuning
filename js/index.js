
function posodobiUro() {
    const zdaj = new Date();

    const ure = zdaj.getHours();
    const minute = String(zdaj.getMinutes()).padStart(2, "0");
    const sekunde = String(zdaj.getSeconds()).padStart(2, "0");

    let pozdrav;

    if (ure < 12) {
        pozdrav = "Dobro jutro";
    } else if (ure < 18) {
        pozdrav = "Dober dan";
    } else {
        pozdrav = "Dober večer";
    }

    document.getElementById("pozdrav").textContent = pozdrav;

    document.getElementById("ura").textContent =
        String(ure).padStart(2, "0") + ":" + minute + ":" + sekunde;
}

posodobiUro();

setInterval(posodobiUro, 1000);
