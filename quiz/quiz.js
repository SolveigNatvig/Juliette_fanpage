//henter HTML elementene
      let mainEl = document.querySelector("#main")//hoved-div
      let quizEl = document.querySelector("#quiz");//quiz-div
      let labelQuestionEl = document.querySelector("#question")//label-element
      let answerEl = document.querySelector("#answer");//input-element
      let btnEl = document.querySelector("#quizBtn");//knapp-element
      let totPointsEl = document.querySelector("#totPoints");//p-element

      
      

      //legger quiz-diven inn i hoved-diven
      mainEl.appendChild(quizEl);
      //legger til de andre HTML-elementene til i quiz-diven
      quizEl.appendChild(labelQuestionEl);
      quizEl.appendChild(answerEl);
      quizEl.appendChild(btnEl);
      quizEl.appendChild(totPointsEl);

      //definer variabelen i
      let i=0;
      //definerer variabelen antPoeng
      let antPoeng = 0;
     
      //array med quiz-spørsmål 
      let questionArr = ["What is a staple item in the Soublin household's freezer?","Who is Juliette's all-time favorite artist?","What is Juliette's dog's name?", "You know her well! wanna try again?", "You should probably get to know her better! wanna try again?"];
      //array med quiz-svar
      let answerArr = ["EDAMAME BEANS","RAVI","KIWI"];


      //det første spørsmålet som står skal være det første elementet i sporsmalArr 
    labelQuestionEl.innerText = questionArr[0];

    //klikk-funksjon til knappen check answer
    btnEl.addEventListener("click",quizFunksjon);
      
    //funksjonen
    function quizFunksjon() { 

      //gir knappen riktig tekst
      btnEl.innerText = "Next question";
      
      //henter brukerinput og gjør om til store bokstaver 
      let answer = (answerEl.value).toUpperCase();
      answerEl.value = "";  

        //dersom brukerinput samsvarer med riktig element på svararrayen skal brukeren få ett poeng
         if(answer == answerArr[i]){
          antPoeng += 1;
        }
        //øker i-variabelen
        i ++;

        //gjør slik at riktig spørsmål kommer opp og at det endres etterhvert som i-verdien øker 
        labelQuestionEl.innerText = questionArr[i];

      

      //skriver ut antall poeng brukeren har
      totPointsEl.innerText = "score: " + antPoeng;

      //dersom i-verdien er større eller lik tre er spørsmålene ferdig, og antall poeng skal påvirke hvilket av de to siste elementene i spørsmålArr som skal dukke opp
      if (i >= 3){

          if(antPoeng < 3){
            
            labelQuestionEl.innerText = questionArr[4];
            if(antPoeng == 2){
              totPointsEl.innerText = "score: 2 ";//skriver antall poeng som tekst istedenfor å bruke variabelen antPoeng slik at brukeren kan lese antall poeng selvom variabelen nullstilles
            }else if(antPoeng == 1){
              totPointsEl.innerText = "score: 1 ";
            }else {
              totPointsEl.innerText = "score: 0 ";
            }
            
          }else{
            
            labelQuestionEl.innerText = questionArr[3];
            totPointsEl.innerText = "score: 3 ";
            
          } 
        
        //endrer knappetekst
        btnEl.innerText = "Try Again";
        //i-variabel får ny verdi slik at funksjonen kan kjøre på nytt dersom brukeren trykker på knappen
        i = -1;
        //antall poeng nullstilles
        antPoeng = 0;
        
        }
      }  