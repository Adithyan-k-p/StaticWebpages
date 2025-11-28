let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector('#reset-btn');
let msg = document.querySelector("#msg");
let newBtn = document.querySelector("#newg-btn");
let msgContainer = document.querySelector(".msg-area");


let turnX = true //playerX, playerO

let winPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const resetBox = () => {
    turnX = true;
    enableBox();
    msgContainer.classList.add("hide");
    for (const box of boxes) {
        box.innerText = '';
    }
}

const disableBox = () => {
    for (const box of boxes) {
        box.disabled = true;
    }
}

const enableBox = () => {
    for (const box of boxes) {
        box.disabled = false;
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congragulation, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBox();
}

const checkWinner = () => {
    for (const pattern of winPattern) {
        let pVal1 = boxes[pattern[0]].innerText;
        let pVal2 = boxes[pattern[1]].innerText;
        let pVal3 = boxes[pattern[2]].innerText;

        if (pVal1 != "" && pVal2 != "" && pVal3 != "") {
            if (pVal1 === pVal2 && pVal1 === pVal3) {
                showWinner(pVal1);
            }
        }

    }
}

boxes.forEach ((box) => {
    box.addEventListener("click", () => {
        if (turnX){
            box.innerText = "X";
            turnX =false;
            
        } else {
            box.innerText = "O";
            turnX =true;
        }
        box.disabled = true;

        checkWinner()
    })
})

newBtn.addEventListener("click",resetBox);
resetBtn.addEventListener("click",resetBox);