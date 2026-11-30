function getComputerChoice () {
    let choice = Math.random();

    return (
        choice >= 0 && choice < 1/3 ? "paper" :
        choice >= 1/3 && choice < 2/3 ? "rock" :
        "scissors" 
    );
}

function getHumanChoice () {
    return prompt("Player turn: ")?.toLowerCase();
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {

        console.log("Computer:" + computerChoice);
        console.log("Human:" + humanChoice);
    if (humanChoice === computerChoice) {
        console.log("A Tie!");
    }
    else if (humanChoice === "paper"){
        if(computerChoice === "rock"){
            console.log("Paper beats rock!");
            humanScore += 1;
        }
        else{
            console.log("Scissors beats paper!");
            computerScore += 1;
        }
    }
    else if (humanChoice === "rock"){
        if(computerChoice === "paper"){
            console.log("Paper beats rock!");
            computerScore += 1;
        }
        else{
            console.log("Rock beats scissors!");
            humanScore += 1;
        }
    }
    else if (humanChoice === "scissors"){
        if(computerChoice === "paper"){
            console.log("Scissors beats paper");
            humanScore += 1;
        }
        else{
            console.log("Rock beats scissors!");
            computerScore += 1;
        }
    }
}

function playGame(){
    for (let i=0; i < 5; i++) {

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
}

    return (
        computerScore > humanScore ? "Computer Wins" :
        computerScore < humanScore ? "Human Wins" :
        "Game ends in a tie"
    );
}

console.log(playGame());