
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

let collectionName = 'message';

let old = document.querySelector('#old');

//lager en funksjon som henter data og legger data til i html
function oldMessages(doc){
  //henter elementer fra dom
  let liEl = document.createElement('li');
  let fullnameEl = document.createElement('p');
  let emailAdressEl = document.createElement('p');
  let earlyMessageEl = document.createElement('p');
  let spaceEl = document.createElement('br');

  liEl.setAttribute('data-id', doc.id);

  //legger til tekstinnhold til variablene fra firebase
  fullnameEl.textContent = doc.data().name;
  emailAdressEl.textContent = doc.data().email;
  earlyMessageEl.textContent = doc.data().message;

  //legger til informasjonen fra firebase i liEl
  liEl.appendChild(fullnameEl);
  liEl.appendChild(emailAdressEl);
  liEl.appendChild(earlyMessageEl);
  liEl.appendChild(spaceEl);

  //legger listeelement ut på nettsiden i diven old
  old.appendChild(liEl);
  
}

//lager et løfte/referanse til dataene i message i firebase, når didde dataene er hentet kjører løkka
db.collection(collectionName).get().then((snapshot) => {
  snapshot.docs.forEach(doc => { 
    console.log(doc.data());
    oldMessages(doc);
  })
})

/*Sources:
https://www.youtube.com/watch?v=kmTECF0JZyQ
*/

