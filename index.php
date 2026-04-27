<!DOCTYPE html>
<html lang="cs">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kalkulačka rozpočtu PC sestavy</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Kalkulačka rozpočtu PC</h1> <div class="section">
            <label for="typSestavy">Vyberte typ sestavy:</label> <select id="typSestavy">
                <option value="15000">Kancelářská (15 000 Kč)</option> <option value="35000">Herní/Grafická (35 000 Kč)</option> </select>
        </div>

        <div class="inputs-grid">
            <input type="number" id="cpu" placeholder="Cena CPU (Kč)"> <input type="number" id="deska" placeholder="Cena základní desky (Kč)"> <input type="number" id="ram" placeholder="Cena RAM (Kč)"> <input type="number" id="ssd" placeholder="Cena SSD (Kč)"> <input type="number" id="zdroj" placeholder="Cena zdroje (Kč)"> <input type="number" id="skrin" placeholder="Cena skříně (Kč)"> <input type="number" id="gpu" placeholder="Cena grafické karty (Kč)"> </div>

        <button onclick="spocitat()">Spočítat</button> <div id="vysledek" class="result-box" style="display: none;">
            <p id="celkovaCenaText"></p> <p id="hlaskaText"></p> </div>
    </div>

    <script src="script.js"></script>
</body>
</html>