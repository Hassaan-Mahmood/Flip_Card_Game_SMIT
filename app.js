let card1 = document.getElementById("card1");
let card2 = document.getElementById("card2");
let card3 = document.getElementById("card3");
let card4 = document.getElementById("card4");
let message = document.getElementById("message");
console.log(message);

let randomNumber = Math.ceil(Math.random() * 4);

function flipCard() {
  if (randomNumber === 1) {
    card1.src = "Images/king.png";
  } else if (randomNumber === 2) {
    card2.src = "Images/queen.jfif";
  } else if (randomNumber === 3) {
    card3.src = "Images/jack.jfif";
  } else if (randomNumber === 4) {
    card4.src = "Images/a.jpg";
  }
  animateCard();
  printMessage();
}

function animateCard() {
  card1.classList.add("animate__flipInY");
  card2.classList.add("animate__flipInY");
  card3.classList.add("animate__flipInY");
  card4.classList.add("animate__flipInY");
}

function printMessage(){
    if (randomNumber === 1){
        message.classList.remove("hide");
    }
}
