// const humanSelection = getHumanChoice();
// const computerSelection = getComputerChoice();
let humanScore = 0;
let computerScore = 0;
let counter = 0;

const containerNode = document.querySelector(".container");
const displayNode = document.querySelector(".display");

displayNode.textContent = `Best of 5`;

containerNode.addEventListener("click", (e) => {
  const evtTarget = e.target;
  let humanSelection;
  if (evtTarget.classList.contains("rock")) {
    humanSelection = "rock";
  } else if (evtTarget.classList.contains("paper")) {
    humanSelection = "paper";
  } else if (evtTarget.classList.contains("scissors")) {
    humanSelection = "scissors";
  } else if (evtTarget.classList.contains("reset")) {
    resetGame();
  }
  if (humanSelection && humanScore < 5 && computerScore < 5)
    playRound(humanSelection, getComputerChoice());
  if (humanScore == 5 || computerScore == 5) displayResult(humanScore);
  e.stopPropagation();
});
// playGame();

function getComputerChoice() {
  const randomNumber = Math.floor(Math.random() * 3) + 1;
  return randomNumber == 1 ? "rock" : randomNumber == 2 ? "paper" : "scissors";
}

// function getHumanChoice() {
//   const humanChoice = prompt("Rock, paper or scissors?", "rock").toLowerCase();
//   return humanChoice;
// }

function playRound(humanChoice, computerChoice) {
  displayNode.innerHTML = `Turn ${++counter} <br>`;
  if (humanChoice == "rock" && computerChoice == "scissors") {
    displayNode.innerHTML += `You won! ${humanChoice} beats ${computerChoice}!`;
    humanScore++;
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    displayNode.innerHTML += `You won! ${humanChoice} beats ${computerChoice}!`;
    humanScore++;
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    displayNode.innerHTML += `You won! ${humanChoice} beats ${computerChoice}!`;
    humanScore++;
  } else if (humanChoice == computerChoice) {
    displayNode.innerHTML += `Draw!`;
  } else {
    displayNode.innerHTML += `You lost! ${computerChoice} beats ${humanChoice}!`;
    computerScore++;
  }
  displayNode.innerHTML += `<br> Human Score: ${humanScore}`;
  displayNode.innerHTML += `<br> Computer Score: ${computerScore}`;
}

function displayResult(humanScore) {
  if (humanScore == 5) {
    displayNode.textContent = `Human Won!`;
    displayNode.innerHTML += `<br> Human Score: ${humanScore}`;
    displayNode.innerHTML += `<br> Computer Score: ${computerScore}`;
  } else {
    displayNode.textContent = `Computer Won!`;
    displayNode.innerHTML += `<br> Human Score: ${humanScore}`;
    displayNode.innerHTML += `<br> Computer Score: ${computerScore}`;
  }
  displayNode.innerHTML += `<br> Press restart to restart game!`;
  // resetGame();
}
function resetGame() {
  displayNode.textContent = `Best of 5`;

  humanScore = 0;
  computerScore = 0;
  counter = 0;
}
