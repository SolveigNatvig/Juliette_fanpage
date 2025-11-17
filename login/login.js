// https://firebase.google.com/docs/web/setup#available-libraries

// Websidens Firebase konfigurasjon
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

// Initialize Firebase
/* const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app); */

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth()
const database = firebase.database()

let DidSignupBtn = document.querySelector("#signupID")
let DidLoginBtn = document.querySelector("#loginID")
DidSignupBtn.addEventListener("click", register)
DidLoginBtn.addEventListener("click", login)

function register(e) {
    e.preventDefault()
    console.log("register")
    //hent alle input fields
    email = document.querySelector('#emailId').value
    password = document.querySelector('#passwordId').value

    if (validate_email(email) == false || validate_password(password) == false) {
        alert('Email or Password is Outta Line!!')
        return
    }

    auth.createUserWithEmailAndPassword(email, password).then(function () {

        let user = auth.currentUser

        let database_ref = database.ref()

        let user_data = {
            email: email,
            last_login: Date.now()
        }

        database_ref.child('users/' + user.uid).set(user_data)
        alert("user created!")

    })
        .catch(function (error) {
            let error_code = error.code;
            let error_message = error.message;

            alert(error_message);
        })
}

function login(e) {
    e.preventDefault()
  
    email = document.querySelector('#loginEmail').value
    password = document.querySelector('#loginPassword').value

    // For test
    console.log(email, password)

    if (validate_email(email) == false || validate_password(password) == false) {
        alert('Email og Password is Outta Line!!')
        return
    }

    auth.signInWithEmailAndPassword(email, password).then(function () {

        let user = auth.currentUser

        let database_ref = database.ref()

        let user_data = {
            last_login: Date.now()
        }

        database_ref.child('users/' + user.uid).update(user_data)

        alert("user logged in")
        console.log("logged in")
    })
        .catch(function (error) {
            let error_code = error.code;
            let error_message = error.message;

            alert(error_message);
        });
}


function validate_email(email) {
    expression = /^[^@]+@\w+(\.\w+)+\w$/
    if (expression.test(email) == true) {
        //email er korrekt
        return true
    } else {
        //email er feil
        return false
    }
}

function validate_password(password) {
    if (password < 6) {
        return false
    } else {
        return true
    }
}