function spocitat() {
    // Definice ID všech vstupních polí podle zadání [cite: 6-12]
    const ids = ['cpu', 'deska', 'ram', 'ssd', 'zdroj', 'skrin', 'gpu'];
    let celkovaCena = 0;

    // Sečtení hodnot [cite: 13, 14]
    ids.forEach(id => {
        const hodnota = parseFloat(document.getElementById(id).value) || 0;
        celkovaCena += hodnota;
    });

    const limit = parseInt(document.getElementById('typSestavy').value);
    const vysledekDiv = document.getElementById('vysledek');
    const cenaText = document.getElementById('celkovaCenaText');
    const hlaskaText = document.getElementById('hlaskaText');

    vysledekDiv.style.display = 'block';
    cenaText.innerText = `Celková cena: ${celkovaCena.toLocaleString()} Kč`; // [cite: 22]

    // Kontrola rozpočtu [cite: 15, 20]
    if (celkovaCena <= limit) {
        vysledekDiv.className = 'result-box success';
        hlaskaText.innerText = "Sestava se vejde do rozpočtu."; // [cite: 23]
    } else {
        vysledekDiv.className = 'result-box error';
        hlaskaText.innerText = "Sestava překračuje rozpočet."; // [cite: 26]
    }
}