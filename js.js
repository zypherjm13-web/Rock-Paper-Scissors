



function getComputerChoice() {
  const number = Math.floor(Math.random() * 3);
  if (number === 0) {
    return "rock";
  } else if (number === 1) {
    return "paper";
  } else {
    return "scissors";
  };
}


function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();
  if (humanChoice === "rock" && computerChoice === "scissors") {
    return ("Human Wins!: Rock beats Scissors!");
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    return ("Human Wins!: Paper beats Rock!");
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    return ("Human Wins!: Scissors beat Paper!");
  } else if (computerChoice === "rock" && humanChoice === "scissors") {
    return ("Computer Wins!: Rock beats Scissors!");
  } else if (computerChoice === "paper" && humanChoice === "rock") {
    return ("Computer Wins!: Paper beats Rock!");
  } else if (computerChoice === "scissors" && humanChoice === "paper") {
    return ("Computer Wins!: Scissors beat Paper");
  } else if (humanChoice === computerChoice) {
    return ("Its a TIE!");
  }
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  
  for (let i = 0; i < 5; i++) {
 const humanChoice = prompt("Enter rock, paper, or scissors: ");
 const computerChoice = getComputerChoice();

 const result = playRound(humanChoice, computerChoice);
 console.log(result);

 if (result === undefined) {
  console.log("Invalid input! Please type rock, paper, or scissors.");
  i--; // redo this round
  continue;
}

 if (result.includes("Human Wins")){
  humanScore++;
 } else if (result.includes("Computer Wins")) {
  computerScore++;
 }
  }


  console.log(`Game Over! Human: ${humanScore} - Computer: ${computerScore}`);
  if (humanScore > computerScore) {
    console.log("You win the game!");
  } else if (computerScore > humanScore) {
    console.log("Computer wins the game!");
  } else {
    console.log("The game is a tie!");
  }
}
playGame();

