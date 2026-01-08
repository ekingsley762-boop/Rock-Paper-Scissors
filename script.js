console.log("Hello, World!");
function getcomputerChoice() {
    const randomnumber = Math.random();
    if (randomnumber < 0.33) {
        return "rock";
    } else if (randomnumber < 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}
console.log(getcomputerChoice());

function gethumanChoice() {
    return prompt("Enter rock, paper, or scissors:");
}
console.log(gethumanChoice());

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === computerChoice) {
        return "It's a tie!";
    } 
    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        return (`You win! ${humanChoice} beats ${computerChoice}.`);
    } else {
        computerScore++;
        return (`You lose! ${computerChoice} beats ${humanChoice}.`);
    }
}
const humanselection = gethumanChoice();
const computerselection = getcomputerChoice();
playRound(humanselection, computerselection);

console.log("Human Score: ", humanScore);
console.log("Computer Score: ", computerScore);

function playgame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();
        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
            return;
        }
        if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            humanScore++;
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
        } else {
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
        }
    }

    playRound(gethumanChoice(), getcomputerChoice());
    playRound(gethumanChoice(), getcomputerChoice());
    playRound(gethumanChoice(), getcomputerChoice());
    playRound(gethumanChoice(), getcomputerChoice());
    playRound(gethumanChoice(), getcomputerChoice());

    console.log("final scores:");
    console.log("Human Score: ", humanScore);
    console.log("Computer Score: ", computerScore);
}
if (humanScore > computerScore) {
    console.log("Congratulations! You are the winner!");
} else if (computerScore > humanScore) {
    console.log("computer wins the game!");
} else {
    console.log("The game is a tie!");
}

playgame();