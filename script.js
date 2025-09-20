function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3)
    if (choice === 0) {
        return "rock"
    }
    else if (choice === 1) {
        return "paper"
    }
    else {
        return "scissor"
    }
}

function getHumanChoice() {
    let choice = prompt("Enter Your Choice (Rock/Paper/Scissor): ")
    choice = choice.toLowerCase()
    return choice
}

let humanScore = 0, computerScore = 0

function playRound(humanChoice, computerChoice) {
    let message = ""
    if ((humanChoice === "rock" && computerChoice === "scissor") || (humanChoice === "paper" && computerChoice === "rock" 
        ||(humanChoice==="scissor" && computerChoice==="paper"))) {
        message = `You WIN! ${humanChoice} beats ${computerChoice}`
        humanScore++
    }
    else if ((humanChoice === "rock" && computerChoice === "paper") || (humanChoice === "paper" && computerChoice === "rock")
     ||(humanChoice==="scissor" && computerChoice==="rock")) {
        message = `You LOSE! ${computerChoice} beats ${humanChoice}`
        computerScore++
    }
    else{
        message=`Draw! You both picked ${computerChoice}`
    }
    console.log(message)
}