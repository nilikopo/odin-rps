const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
let humanScore = 0;
let computerScore = 0;
playGame();

function getComputerChoice() {
  const randomNumber = Math.floor(Math.random() * 3) + 1;
  return randomNumber == 1 ? "rock" : randomNumber == 2 ? "paper" : "scissors";
}

function getHumanChoice() {
  const humanChoice = prompt("Rock, paper or scissors?", "rock").toLowerCase();
  return humanChoice;
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice == "rock" && computerChoice == "scissors") {
    console.log(`You won! ${humanChoice} beats ${computerChoice}!`);
    humanScore++;
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    console.log(`You won! ${humanChoice} beats ${computerChoice}!`);
    humanScore++;
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    console.log(`You won! ${humanChoice} beats ${computerChoice}!`);
    humanScore++;
  } else if (humanChoice == computerChoice) {
    console.log(`Draw!`);
  } else {
    console.log(`You lost! ${computerChoice} beats ${humanChoice}!`);
    computerScore++;
  }
  console.log(`Human Score: ${humanScore}`);
  console.log(`Computer Score: ${computerScore}`);
}

function playGame() {
  console.log("Best of 5");

  while (humanScore < 5 && computerScore < 5) {
    playRound(getHumanChoice(), getComputerChoice());
  }
}
