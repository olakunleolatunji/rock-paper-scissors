function getComputerChoice () {
    let choice = Math.random();

    return (
        choice >= 0 && choice < 1/3 ? "paper" :
        choice >= 1/3 && choice < 2/3 ? "rock" :
        "scissors"
    );
}

let humanScore = 0;
let computerScore = 0;

const resultPerPlay = document.querySelector("#resultPerPlay");

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        resultPerPlay.textContent = "A Tie!";
    }
    else if (humanChoice === "paper"){
        if(computerChoice === "rock"){
            resultPerPlay.textContent = "Paper beats rock!";
            humanScore += 1;
        }
        else{
            resultPerPlay.textContent = "Scissors beats paper!";
            computerScore += 1;
        }
    }
    else if (humanChoice === "rock"){
        if(computerChoice === "paper"){
            resultPerPlay.textContent = "Paper beats rock!";
            computerScore += 1;
        }
        else{
            resultPerPlay.textContent = "Rock beats scissors!";
            humanScore += 1;
        }
    }
    else if (humanChoice === "scissors"){
        if(computerChoice === "paper"){
            resultPerPlay.textContent = "Scissors beats paper";
            humanScore += 1;
        }
        else{
            resultPerPlay.textContent = "Rock beats scissors!";
            computerScore += 1;
        }
    }
}

const buttons =  document.querySelectorAll("button");
const resultsDisplay = document.querySelector("#results");

buttons.forEach(button => {
    button.addEventListener("click", (event) => {
        const computerSelection = getComputerChoice();
        const humanSelection = event.currentTarget.id;

        playRound(humanSelection, computerSelection);

        resultsDisplay.textContent = "Computer " + computerScore + " - " + humanScore + " Human";

        if(humanScore === 5 || computerScore === 5) {
            resultsDisplay.textContent = humanScore === 5 ? "Human Wins!" : "Computer Wins";

            resultsDisplay.classList.add("winner");

            setTimeout(() => {
                resultsDisplay.classList.remove("winner");
                resultPerPlay.textContent = "";
                resultsDisplay.textContent = "Computer 0 - 0 Human";
            }, 2000);
            
            humanScore = 0;
            computerScore = 0;

        }
    });
});