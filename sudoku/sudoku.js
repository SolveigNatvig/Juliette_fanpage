// Setter de tre forskjellige brettene
const easy = [
    "6------7------5-2------1---362----81--96-----71--9-4-5-2---651---78----345-------",
    "685329174971485326234761859362574981549618732718293465823946517197852643456137298"
];
const medium = [
    "--9-------4----6-758-31----15--4-36-------4-8----9-------75----3-------1--2--3--",
    "619472583243985617587316924158247369926531478734698152891754236365829741472163895"
];
const hard = [
    "-1-5-------97-42----5----7-5---3---7-6--2-41---8--5---1-4------2-3-----9-7----8--",
    "712583694639714258845269173521436987367928415498175326184697532253841769976352841"
];

// Lager variabler
var timer;
var timeRemaining;
var lives;
var selectedNum;
var selectedTile;
var disableSelect;

window.onload = function() {
    // Kjør startspill funksjon når knappen trykkes
    id("start-btn").addEventListener("click", startGame);
    // Legg til Event Listener til hvert nummer i containeren
    for (let i = 0; i < id("number-container").children.length; i++) {
        id("number-container").children[i].addEventListener("click", function() {
            // Hvis selecting ikke er skrudd av
            if (!disableSelect) {
                // Hvis nummer allerede er valgt
                if (this.classList.contains("selected")) {
                    // Ta da bort selection
                    this.classList.remove("selected");
                    selectedNum = null;
                } else {
                    // Velg vekk alle nummere
                    for (let i = 0; i < 9; i++) {
                        id("number-container").children[i].classList.remove("selected");
                    }
                    // Velg den og oppdater selectNum variablen
                    this.classList.add("selected");
                    selectedNum = this;
                    updateMove();
                }
            }
        })
    }
}

function startGame() {
    // Velg brettets vanskelighetsgrad
    let board;
    if (id("diff-1").checked) board = easy[0];
    else if (id("diff-2").checked) board = medium[0];
    else board = hard[0];
    // Sett liv til 3 og aktiver selecting nummere og ruter
    lives = 10;
    disableSelect = false;
    id("lives").textContent = "Lives Remaining: 10";
    // Lager brettet basert på vanskelighetsgrad
    generateBoard(board);
    // Starter timeren
    startTimer();
    // Setter tema basert på input
    if (id("theme-1").checked) {
        qs("body").classList.remove("dark");
        qs("body").classList.remove("juliette");
    } else if (id("theme-3").checked) {
        qs("body").classList.remove("dark");
        qs("body").classList.add("juliette");
    } else {
        qs("body").classList.remove("juliette");
        qs("body").classList.add("dark");
    }
    // Viser number container
    id("number-container").classList.remove("hidden");
}

function startTimer() {
    // Setter gjenverende tid basert på input
    if (id("time-1").checked) timeRemaining = 600;
    else if (id("time-2").checked) timeRemaining = 1200;
    else timeRemaining = 1800;
    // Setter timer for første sekund
    id("timer").textContent = timeConversion(timeRemaining);
    // Setter timer til å oppdatere seg hvert sekund
    timer = setInterval(function() {
        timeRemaining --;
        // Hvis det ikke er noe tid igjen slutt spillet
        if (timeRemaining === 0) endGame();
        id("timer").textContent = timeConversion(timeRemaining);
    }, 1000)
}

// Konverterer sekunder til string av MM:SS format
function timeConversion(time) {
    let minutes = Math.floor(time / 60);
    if (minutes < 10) minutes = "0" + minutes;
    let seconds = time % 60;
    if (seconds < 10) seconds = "0" + seconds;
    return minutes + ":" + seconds;
}

function generateBoard(board) {
    // Renser forrige brett
    clearPrevious();
    let idCount = 0;
    // Lag 81 ruter
    for (let i = 0; i < 81; i++) {
        // Lag et nytt spillparagraf element
        let tile = document.createElement("p");
        // Hvis ruten ikke er skal være blank
        if (board.charAt(i) != "-") {
            // Setter rute tekst til korrekt nummer
            tile.textContent = board.charAt(i);
        } else {
            // Add click event listener to tile Legger til click event Listener
            tile.addEventListener("click", function() {
                // Hvis selecting ikke er skrudd av
                if (!disableSelect) {
                    // Hvis ruten allerede er valgt
                    if (tile.classList.contains("selected")) {
                        // Ta da bort selection
                        tile.classList.remove("selected");
                        selectedTile = null;
                    } else {
                        // Velg vekk alle andre ruter
                        for (let i = 0; i < 81; i++) {
                            qsa(".tile")[i].classList.remove("selected");
                        }
                        // Legg til selection og oppdater variablen
                        tile.classList.add("selected");
                        selectedTile = tile;
                        updateMove();
                    }
                }
            });
        }
        // Gi ruten en id
        tile.id = idCount;
        idCount ++;
        // Legg til class til alle ruter
        tile.classList.add("tile");
        if ((tile.id > 17 && tile.id < 27) || (tile.id > 44 && tile.id < 54)) {
            tile.classList.add("bottomBorder");
        }
        if ((tile.id + 1) % 9 == 3 || (tile.id + 1) % 9 == 6) {
            tile.classList.add("rightBorder");
        }
        // Legg til rute til brett
        id("board").appendChild(tile);
    }
}

function updateMove() {
    // Hvis en rute og et nummer er valgt
    if (selectedTile && selectedNum) {
        // Sett ruten til det korrekte nummeret
        selectedTile.textContent = selectedNum.textContent;
        // Hvis nummeret matcher med det korresponderende nummeret i solution key
        if (checkCorrect(selectedTile)) {
            // Velg vekk alle ruter
            selectedTile.classList.remove("selected");
            selectedNum.classList.remove("selected");
            // Clear den valgte variablen
            selectedNum = null;
            selectedTile = null;
            // Skjekker om brettet er ferdig
            if (checkDone()) {
                endGame();
            }
            // Hvis nummeret ikke matcher med solution key
        } else {
            // Skru av selecting nye nummere i ett sekund
            disableSelect = true;
            // Gjør ruten rød
            selectedTile.classList.add("incorrect");
            // Run in one second Kjør om ett sekund
            setTimeout(function() {
                // Subtraer liv med 1
                lives --;
                // Hvis det ikke er noen liv igjen slutt spillet
                if (lives === 0) {
                    endGame();
                } else {
                    // Hvis liv ikke er null
                    // Oppdater lvi teksten
                    id("lives").textContent = "Lives Remaining: " + lives;
                    // Renable selecting nummere og liv
                    disableSelect = false;
                }
                // Ta tilbake rute farge og ta bort selected fra begge
                selectedTile.classList.remove("incorrect");
                selectedTile.classList.remove("selected");
                selectedNum.classList.remove("selected");
                // Rens rute teksten og rens selected variabler
                selectedTile.textContent = "";
                selectedTile = null;
                selectedNum = null;

            }, 1000);
        }
    }
}

function checkDone() {
    let tiles = qsa(".tile");
    for (let i = 0; i < tiles.length; i++) {
        if (tiles[i].textContent === "") return false;
    }
    return true;
}

function endGame() {
    // Ta bort handlinger og stopp timer
    disableSelect = true;
    clearTimeout(timer);
    // Vis vinn eller tap beskjed
    if (lives === 0 || timeRemaining === 0) {
        id("lives").textContent = "You lost!";
    } else {
        id("lives").textContent = "You won!";
    }
}

function checkCorrect(tile) {
    // Sett solution basert på vanskelighetsgrad valg
    let solution;
    if (id("diff-1").checked) solution = easy[1];
    else if (id("diff-2").checked) board = medium[1];
    else solution = hard[1];
    // Hvis rutens nummer ikke er lik som solution nummer
    if (solution.charAt(tile.id) === tile.textContent) return true;
    else return false;
}

function clearPrevious() {
    // Få tilgang til alle ruter
    let tiles = qsa(".tile");
    // Ta bort alle ruter
    for (let i = 0; i < tiles.length; i++) {
        tiles[i].remove();
    }
    // Hvis det er en timer rens den
    if (timer) clearTimeout(timer);
    // Velg vekk alle nummere
    for (let i = 0; i < id("number-container").children.length; i++) {
        id("number-container").children[i].classList.remove("selected");
    }
    // Rens valgte variabler
    selectedTile = null;
    selectedNum = null;
}

// Hjelpe funksjoner
function id(id) {
    return document.getElementById(id);
}

function qs(selector) {
    return document.querySelector(selector);
}

function qsa(selector) {
    return document.querySelectorAll(selector);
}