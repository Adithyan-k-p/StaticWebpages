let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorepara.innerText = userScore;
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorepara.innerText = compScore;
        msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = 'red';
    }
}

const genCompChoice =() => {
    const option = ['rock','paper','scissor'];
    const randomIdx = Math.floor(Math.random()*3);
    return option[randomIdx];
}

const playGame = (userChoice) => {

    let compChoice = genCompChoice();
    if (userChoice === compChoice) {
        console.log(`Draw ${userChoice}`)
        msg.innerText = "Game DRAW! Play Again";
        msg.style.backgroundColor = 'blue';
    } else {
        let userWin = true ;
        if (userChoice == "rock"){
            //paper, scissor
            userWin = compChoice === "paper" ? false : true;
        }else if (userChoice == 'paper') {
            //rock, scissor
            userWin = compChoice === "scissor" ? false : true;
        }else {
            //rock, paper
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
});