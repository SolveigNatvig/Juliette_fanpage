
let decreaseEl = document.querySelector(".bl")
let increaseEl = document.querySelector(".br")

let topEl = document.querySelector(".t")

//let count = 0;

//Dersom count i local storage ikke er satt skal den settes til 0
if(!localStorage.count){
    localStorage.count = 0
}

// skriver innholdet i count fra local storage i top
topEl.innerText = localStorage.count

//legger til lyttere til minus og pluss, minking og senking av tallet
decreaseEl.addEventListener("click", decreaseNumber)

increaseEl.addEventListener("click", increaseNumber)


function decreaseNumber(){
    localStorage.count = Number(localStorage.count) - 1
    topEl.innerText = localStorage.count
}

function increaseNumber(){
    localStorage.count = Number(localStorage.count) + 1
    topEl.innerText = localStorage.count
}