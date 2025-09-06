let userScore = 0;
let comScore = 0;
let drawScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const comScorePara = document.querySelector("#comp-score");
const drawScorePara = document.querySelector("#draw-score");
let resetbtn = document.querySelector(".restart");

const drawGame = () => {
  drawScore++;
  drawScorePara.innerText = drawScore;
  msg.innerText = "game draw";
  msg.style.backgroundColor = "blue";
};

const showWinner = (userWin, userChoice, comChoice) => {
  if (userWin === true) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `you win ${userChoice} beats the ${comChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    comScore++;
    comScorePara.innerText = comScore;
    msg.innerText = `you lose ${comChoice} beats the ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  console.log("user choice", userChoice);
  // generate computer choice
  const comChoice = genComChoice();
  console.log("computer choice", comChoice);

  if (userChoice === comChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      // scissor,paper
      userWin = comChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      // rock , paper
      userWin = comChoice === "scissors" ? false : true;
    } else {
      // rock , paper
      userWin = comChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, comChoice);
  }
};

const genComChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    // console.log("choice was clicked", userChoice);
    playGame(userChoice);
  });
});
const reset = () => {
  userScore = 0;
  comScore = 0;
  drawScore = 0;
  userScorePara.innerText = userScore;
  comScorePara.innerText = comScore;
  drawScorePara.innerText = drawScore;
  msg.innerText = "play your move";
  msg.style.backgroundColor="rgb(7, 7, 52)";
};

resetbtn.addEventListener("click", reset);
