
function izracunajPorabo() {

    const gorivo = Number(document.getElementById("gorivo").value);
    const kilometri = Number(document.getElementById("kilometri").value);

    const rezultat = document.getElementById("rezultat");

    if (gorivo <= 0 || kilometri <= 0 ||
        !Number.isFinite(gorivo) || !Number.isFinite(kilometri)) {

        rezultat.textContent = "Vnesi pravilne podatke.";
        return;
    }

    const poraba = (gorivo / kilometri) * 100;

    rezultat.textContent =
        "Povprečna poraba je " + poraba.toFixed(2) + " l/100 km.";
}

document.getElementById("izracunaj").addEventListener("click", izracunajPorabo);
