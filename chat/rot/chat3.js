// Import the functions you need from the SDKs you need
//import { initializeApp } from "https://www.gstatic.com/firebasejs/9.7.0/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration !!MÅ ALLTID VÆRE MED, ER UNIK FOR VÆR HVER DATABASE
const firebaseConfig = {
    apiKey: "AIzaSyDQ8OxxjNJG2EmKVXrfeHN-MPCtAGzi-gY",
    authDomain: "database-8b383.firebaseapp.com",
    projectId: "database-8b383",
    storageBucket: "database-8b383.appspot.com",
    messagingSenderId: "560631491828",
    appId: "1:560631491828:web:4ac27ee8bf187dbba7c2a1"
};

// Initialize Firebase !!MÅ ALLTID VÆRE MED
firebase.initializeApp(firebaseConfig);

// Lager en referanse til databasen !!MÅ ALLTID VÆRE MED
let db = firebase.firestore();

let collectionName = "message";

//henter elementer fra dom
let hovedEl = document.querySelector("#container");
let emailEl = document.querySelector('#emailAdr');
let messageEl = document.querySelector('#message');
let mailEl = document.querySelector('#mail');
let nameEl = document.querySelector('#name')

//legger til lytter til knappen
let sendBtn = document.querySelector('#send');

sendBtn.addEventListener("click", function send(){

     console.log(messageEl.value)
     console.log(emailEl.value)
    
 
     db.collection(collectionName).add({
         email: emailEl.value,
         message: messageEl.value
     })
 
     //tømmer input-feltene
     nameEl.value = ""
     emailEl.value = ""
     messageEl.value = ""
 
     //console.log(`Bruker med navn ${fornavn.value} er lagt til`)
     
     
     //oppdaterer brukerne ved å kalle funksjon
     getMessage()
     
 })


 //definerer funksjon
function getMessage(){
    // Henter data. Når dataene er ferdig hentet, starter "then"-biten
    db.collection("Message").orderBy("message").get().then((snapshot) => {
    // Henter ut dokumentene
    let dokumenter = snapshot.docs;

    // Skriver dokumentene til konsollen
    //console.log(dokumenter);

    //tømmer diven
    //hovedEl.innerHTML = "";

    // Går gjennom dokumentene og sender dem videre      
    for (let i = 0; i < dokumenter.length; i++) {
        let data = dokumenter[i].data();
        //console.log(data);

        //henter id
        let id = dokumenter[i].id

        hovedEl.innerHTML += `<h2>Message ${i+1}</h2>`
        hovedEl.innerHTML += `<p>Email: ${data.emailEl}</p>`
        hovedEl.innerHTML += `<p>Message: ${data.messageEl}</p>`

        //knapp som sletter bruker
        //hovedEl.innerHTML += `<button data-id="${id}" class="slett">Slett bruker</button>`
        //hovedEl.innerHTML += `<br><br>`
    }

    //henter slett knappene fra DOM
    //let slettBtn = document.querySelectorAll(".slett");

    //for(let i=0; i<slettBtn.length; i++){
    //    slettBtn[i].addEventListener('click', deleteUsers)
    //}
});
}

//kaller funksjonen
getMessage()

//document.getElementById('#form').action; //Will retrieve it
/*let formEl = document.querySelector('<form>')
function setAction(formEl) {
  formEl.action = "https://formsubmit.co/linn2cinder@gmail.com";
  alert(formEl.action);
  return false;
}*/

//document.getElementById('#form').action = "https://formsubmit.co/linn2cinder@gmail.com";
//let form = document.createElement('<form action="https://formsubmit.co/linn2cinder@gmail.com" method="POST">');