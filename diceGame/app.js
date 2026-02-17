let playersInput = document.querySelectorAll("input");
let rollBtn = document.querySelectorAll(".dice");
let score_span = document.querySelectorAll("span");
let endBtn = document.querySelector("#endBtn");
let resultDiv = document.querySelector("#resultDiv");

// disabled end button at the starting stage

endBtn.disabled = true;
let btnCount = 0;

// adding event listner on the roll button

for (let i = 0; i < rollBtn.length; i++) {
  rollBtn[i].addEventListener("click", rollTheDice);
}

// here is the logic of roll the dice

function rollTheDice(e) {
  let getNum = randomNum();
  btnCount++;

  if(btnCount==5){

    endBtn.disabled = false;

  }

  let bntClicked = e.target;
  bntClicked.disabled = true;
  let bntClickedId = bntClicked.id.slice(3)-1; // -1 to convert btn number to btn indexx

  score_span[bntClickedId].innerText = getNum;

  
}

// this function is for generatint random number from one to six

function randomNum() {
  return Math.floor(Math.random() * 6) + 1;
}

// now end button comes into the picture

endBtn.addEventListener("click", calculateResult);

function calculateResult(){

    let highiestScore = 0;

   for(let t of score_span){

    if(highiestScore<t.innerText){
        highiestScore = +t.innerText;
    }
   }

   let nameOfHighScore = [];

   for(let i=0; i<score_span.length; i++){

    if(highiestScore==score_span[i].innerText){

       nameOfHighScore.push(playersInput[i].value); 

    }

   }

   resultDiv.innerText = `Winner ${nameOfHighScore.join(" , ")}`;

}