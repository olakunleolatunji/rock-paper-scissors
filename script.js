function getComputerChoice () {
    let choice = Math.random();
    //console.log(choice);

    return (
        choice >= 0 && choice < 0.35 ? "Paper" :
        choice >= 0.35 && choice < 0.70 ? "Rock" :
        "Scissors" 
    );
}

let computerChoice = getComputerChoice();
console.log(computerChoice);

function getHumanChoice () {
    let humanNumberTypedIn = Number(prompt("Enter 0-Rock, 1-Paper, 2-Scissors"));

    switch(humanNumberTypedIn) {
        case 0:
            return "Rock";
        case 1:
            return "Paper";
        case 2:
            return "Scissors";
    }
}

let humanChoice = getHumanChoice();
console.log(humanChoice);

let humanScore = 0;
let computerScore = 0;