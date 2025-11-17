
// Your web app's Firebase configuration !!MÅ ALLTID VÆRE MED, ER UNIK FOR HVER DATABASE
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
let nameEl = document.querySelector('#name');
let formEl = document.querySelector('#form');
let sendBtn = document.querySelector('#send');

//legger til lytter til knappen
sendBtn.addEventListener("click", function send(){
     console.log(nameEl.value)
     console.log(messageEl.value)
     console.log(emailEl.value)
    
 //legger teksten fra input og textarea inn i firebase
     db.collection(collectionName).add({
         name: nameEl.value,
         email: emailEl.value,
         message: messageEl.value
     })

 
     console.log(`Bruker med navn er lagt til`)
     
     
     //oppdaterer brukerne ved å kalle funksjon
     getMessage()
     
 })


 //definerer funksjon
function getMessage(){
    // Henter data. Når dataene er ferdig hentet, starter "then"-biten
    db.collection("Message").orderBy("message").get().then((snapshot) => {
    // Henter ut dokumentene
    let dokumenter = snapshot.docs;


    // Går gjennom dokumentene og sender dem videre      
    for (let i = 0; i < dokumenter.length; i++) {
        let data = dokumenter[i].data();
        //console.log(data);

        //henter id
        let id = dokumenter[i].id

        hovedEl.innerHTML += `<h2>Message ${i+1}</h2>`
        hovedEl.innerHTML += `<p>Name: ${data.nameEl}</p>`
        hovedEl.innerHTML += `<p>Email: ${data.emailEl}</p>`
        hovedEl.innerHTML += `<p>Message: ${data.messageEl}</p>`
});
}

//kaller funksjonen
getMessage()