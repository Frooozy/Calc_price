/**
 * Hlavní funkce pro výpočet ceny a kontrolu rozpočtu
 */
function vypocitejSestavu() {
    // 1. Definice všech ID políček pro snadný přístup 
    const komponenty = ['cpu', 'deska', 'ram', 'ssd', 'zdroj', 'skrin', 'gpu'];
    
    let celkovaCena = 0;

    // 2. Cyklus, který projde všechna pole a sečte jejich hodnoty
    komponenty.forEach(id => {
        const hodnota = parseFloat(document.getElementById(id).value);
        // Pokud je pole prázdné nebo není číslo, přičteme 0
        celkovaCena += isNaN(hodnota) ? 0 : hodnota;
    });

    // 3. Načtení vybraného rozpočtového limitu [cite: 17-19]
    const limit = parseInt(document.getElementById('typSestavy').value);
    
    // 4. Získání prvků pro výpis výsledků
    const boxVysledek = document.getElementById('vysledek');
    const textCena = document.getElementById('vypisCena');
    const textStatus = document.getElementById('vypisStatus');

    // 5. Zobrazení výsledkového boxu a nastavení textu ceny [cite: 14, 22, 25]
    boxVysledek.style.display = 'block';
    textCena.innerHTML = `<strong>Celková cena: ${celkovaCena.toLocaleString()} Kč</strong>`;

    // 6. Kontrola, zda se cena vejde do rozpočtu [cite: 15, 23, 26]
    if (celkovaCena <= limit) {
        boxVysledek.className = "result-display v-limitu";
        textStatus.innerText = "Sestava se vejde do rozpočtu.";
    } else {
        boxVysledek.className = "result-display pres-limit";
        textStatus.innerText = "Sestava překračuje rozpočet.";
    }
}