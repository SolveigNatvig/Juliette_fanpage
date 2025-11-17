//lager et array med ordene som skal gjettes
//import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

//import { orderBy} from "firebase/firestore";  

const firebaseConfig = {
    apiKey: "AIzaSyA5gXJwM4WnsVGaMRdC4VnZiz9Kk3NdGIg",
    authDomain: "juliette-a1d89.firebaseapp.com",
    databaseURL: "https://juliette-a1d89-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "juliette-a1d89",
    storageBucket: "juliette-a1d89.appspot.com",
    messagingSenderId: "91747984483",
    appId: "1:91747984483:web:a173aa812711310ad0c456",
    measurementId: "G-D990345YXD"
  };
  
  firebase.initializeApp(firebaseConfig);
  // Initialize Firebase
  //const app = initializeApp(firebaseConfig);
  //const analytics = getAnalytics(app);
  let db = firebase.firestore();
  
  
  let listEl = document.querySelector("#liste");
  
  let guessed_Word = [
    "juliette",
    "kiwi",
    "ui",
    "isbade",
    "volleyball",
    "france",
    "vietnam",
    "sommer",
    "bønner",
    "edamame",
    "nordveien",
    "lol",
    "ja",
    "baigner",
    "sheep",
    "surf",
    "durian",
    "ravi"
  ]
  
  let answer = '';
  let maxWrong = 6;
  let mistakes = 0;
  let guessed = []
  let wordStatus = null;
  const reset = document.getElementById("resetbtn");
  //let sistePoeng = [];
  //let name = [];

  
  
  scoreBoard()

  //Velger et random ord fra listen over
  function randomWord() {
    answer = guessed_Word[Math.floor(Math.random() * guessed_Word.length)];
  }

  //Lager et tastatur hvor hver bokstav er en knapp
  //map lager et nytt array med bokstavene i 
  function keyboardBtn() {
    let buttonsHTML = 'abcdefghijklmnopqrstuvwxyzæøå'.split('').map(letter =>
      ` 
        <button
          class="knappT"
          id='` + letter + `'
          onClick="handling('`+ letter + `')"
          >
           ` + letter + `
        </button>
    `).join('');
    //Joint('') gjør at kommaene mellom hver bokstav forsvinner
    document.getElementById('tastatur').innerHTML = buttonsHTML;
  }
  
  //sjekker om bokstaven som blir trykket på er inni ordet eller ikke. 
  
  function handling(chosenLet) {
    guessed.indexOf(chosenLet) == -1 ? guessed.push(chosenLet) : null; document.getElementById(chosenLet).setAttribute('disabled', true);
  
  
    if (answer.indexOf(chosenLet) >= 0) {
      guessedWord();
      checkWin();
    } else if (answer.indexOf(chosenLet) < 0) {
      mistakes++;
      updateMis();
      checkLost();
      updatePic();
    }
  }
  
  //dersom bokstaven er i ordet skal den puttes inn, men dersom den ikke er i ordet skal _ bli værende
  function guessedWord() {
    wordStatus = answer.split('').map(letter => (guessed.indexOf(letter) >= 0 ? letter : " _ ")).join('');
  
    document.getElementById('ordgjett').innerHTML = wordStatus;
  }
  
  //sjekker om hele ordet er gjettet, og forteller hva som skal skje dersom det er gjettet
  function checkWin() {
    if (wordStatus === answer) {
      document.getElementById('bilde').src = "hangman7.png"
      document.getElementById('resetbtn').innerHTML = "play again?"
      document.getElementById('tastatur').innerHTML = "U won!!"
      higestScore()
    }
  }
  
  //sjekker om man har brukt opp alle forsøkene sine og tapt
  function checkLost() {
    if (mistakes === maxWrong) {
      document.getElementById('ordgjett').innerHTML = "The word was " + answer
      document.getElementById('tastatur').innerHTML = "U lost..."
      document.getElementById('resetbtn').innerHTML = "Wanna try again?"
      updatePic()
    }
  }
  
  //oppdaterer bilde om det tas feil
  function updatePic() {
    document.getElementById('bilde').src = "hangman" + mistakes +
      ".png"
  }
  
  
  reset.addEventListener("click", nullstill);
  //forteller hva som skjer dersom reset knappen er trykket på
  function nullstill() {
    mistakes = 0;
    guessed = [];
    document.getElementById('bilde').src = "hangman0.png";
    document.getElementById('resetbtn').innerHTML = "Reset"
  
    updateMis();
    randomWord();
    keyboardBtn();
    guessedWord();
  }
  
  function updateMis() {
    document.getElementById('feil').innerHTML = mistakes;
  
  }

//Putter navnet og poenget ditt inn i firebasen
  function higestScore() {
    let navnEl = window.prompt("Nearly done, whats your name? ")
    listEl.innerHTML = ""
    db.collection("hangman").add({
      poeng: mistakes,
      navn: navnEl
    })
    ''
    scoreBoard();
  }

//Oppdaterer score tavle
  function scoreBoard(){
    db.collection("hangman").orderBy("poeng", "asc").limit(5).get().then((snapshot) => {
      let dokumenter = snapshot.docs;
  
      for (let i = 0; i < dokumenter.length; i++) {
        let data = dokumenter[i].data()
        
        listEl.innerHTML += `<li> ${data.navn} ${data.poeng} </li>`;
      }
    })
  }
  
  
  randomWord();
  keyboardBtn();
  guessedWord();
  
  
  