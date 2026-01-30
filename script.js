
const buttons = document.querySelectorAll("#rock, #paper, #scissors");


let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;
const maxRounds = 5;

const result = document.getElementById("result");
const humanScoreDisplay = document.getElementById("humanScore");
const computerScoreDisplay = document.getElementById("computerScore");



function getComputerChoice() {
    const random = Math.random();

    if (random < 0.33) return "rock";
    else if (random < 0.66) return "paper";
    else return "scissors";
}

function disableButtons() {
    buttons.forEach(button => button.disabled = true);
}


function playRound(humanChoice) {

    if (roundsPlayed >= maxRounds) 
        return;

    const computerChoice = getComputerChoice();
    
   if (humanChoice === computerChoice) {
    result.textContent = `Tie! You ${getEmoji(humanChoice)} vs Computer ${getEmoji(computerChoice)}`;
    result.classList.add("win");
}
else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
) {
    humanScore++;
    result.textContent = `You win! You ${getEmoji(humanChoice)} beats Computer ${getEmoji(computerChoice)}`;
    result.classList.add("win");
} 
else {
    computerScore++;
    result.textContent = `You lose! Computer ${getEmoji(computerChoice)} beats You ${getEmoji(humanChoice)}`;
    result.classList.add("win");
}

    roundsPlayed++;

    humanScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;


    // End game after 5 rounds
    if (roundsPlayed === maxRounds) {
        disableButtons();
        if (humanScore > computerScore) {
            result.textContent = "🎉 You WON the game!";
        } 
        
        else if (computerScore > humanScore) {
            result.textContent = "💻 Computer wins the game!";
        } 
        
        else {
            result.textContent = "🤝 It's a tie game!";
        }
    }
}

// BUTTON EVENT LISTENERS
document.getElementById("rock")
    .addEventListener("click", () => playRound("rock"));

document.getElementById("paper")
    .addEventListener("click", () => playRound("paper"));

document.getElementById("scissors")
    .addEventListener("click", () => playRound("scissors"));

document.getElementById("restart")
.addEventListener("click", restartGame);

function restartGame() {
    humanScore = 0;
    computerScore = 0;
    roundsPlayed = 0;
    
    result.textContent = "";
    humanScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;
    result.classList.add("win");


    buttons.forEach(button => button.disabled = false);
}
function getEmoji(choice){
    const emojis = {
        rock: "🪨",
        paper: "📄",
        scissors: "✂️"
    };

    return emojis[choice];
}

