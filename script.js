function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3)
    if (choice === 0) {
        return "rock"
    }
    else if (choice === 1) {
        return "paper"
    }
    else {
        return "scissors"
    }
}

function playGame() {
    let humanScore = 0, computerScore = 0
    let round = 0

    const result=document.querySelector(".result")
    const score=document.querySelector(".score")

    function playRound(humanChoice, computerChoice) {
        let message = ""
        if ((humanChoice === "rock" && computerChoice === "scissors") || (humanChoice === "paper" && computerChoice === "rock"
            || (humanChoice === "scissors" && computerChoice === "paper"))) {
            message = `You WIN! ${humanChoice} beats ${computerChoice}`
            humanScore++
        }
        else if ((humanChoice === "rock" && computerChoice === "paper") || (humanChoice === "paper" && computerChoice === "scissors")
            || (humanChoice === "scissors" && computerChoice === "rock")) {
            message = `You LOSE! ${computerChoice} beats ${humanChoice}`
            computerScore++
        }
        else {
            message = `Draw! You both picked ${computerChoice}`
        }
        console.log(message)
        result.textContent=message
        score.textContent=`Score! You: ${humanScore}  Computer: ${computerScore}`
        
        if (round === 4) {

        }
    }
    function eventHandler(event) {
        const humanChoice = event.target.classList[1]
        if (humanChoice != "restart") {
            if (round < 5) {
                console.log(humanChoice)
                const computerChoice = getComputerChoice()
                playRound(humanChoice, computerChoice)
                round++
            }
        }
        else {
            round = 0
            humanScore=0
            computerScore=0
            result.textContent=""
            score.textContent=`Score! You: 0  Computer: 0`
        }
    }

    function getHumanChoice() {

        document.body.addEventListener("click", eventHandler)

    }
    getHumanChoice()

}
playGame()
