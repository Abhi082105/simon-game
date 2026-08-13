let gameSeq = [];
let userSeq = [];

let started = false;

let btns = ["yellow", "red", "purple", "green"];

let level = 0;

let h2 = document.querySelector("h2");
let score = document.querySelector("#score");
let startBtn = document.querySelector("#startBtn");


// START GAME
function startGame() {

    if (started == true) {
        return;
    }

    started = true;

    level = 0;
    gameSeq = [];
    userSeq = [];

    score.innerText = "";

    startBtn.style.display = "none";

    levelUp();
}


// DESKTOP KEYBOARD START
document.addEventListener("keydown", function () {

    if (started == false) {
        startGame();
    }

});


// MOBILE START BUTTON
startBtn.addEventListener("click", function () {

    startGame();

});


// COMPUTER FLASH
function gameFlash(btn) {

    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);

}


// USER FLASH
function userFlash(btn) {

    btn.classList.add("userflash");

    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);

}


// NEXT LEVEL
function levelUp() {

    userSeq = [];

    level++;

    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * btns.length);

    let randColor = btns[randIdx];

    let randBtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);

    console.log("Game Sequence:", gameSeq);

    gameFlash(randBtn);

}


// CHECK ANSWER
function checkAns() {

    let idx = userSeq.length - 1;

    if (userSeq[idx] === gameSeq[idx]) {

        console.log("Same value");

        if (userSeq.length === gameSeq.length) {

            setTimeout(function () {
                levelUp();
            }, 1000);

        }

    } else {

        gameOver();

    }

}


// BUTTON CLICK
function btnPress() {

    if (started == false) {
        return;
    }

    let btn = this;

    userFlash(btn);

    let userColor = btn.getAttribute("id");

    userSeq.push(userColor);

    console.log("User Sequence:", userSeq);

    checkAns();

}


// GAME OVER
function gameOver() {

    let finalScore = level;

    h2.innerText = "Game Over!";

    score.innerText = `Your Score: ${finalScore}`;

    startBtn.innerText = "Play Again";

    startBtn.style.display = "inline-block";

    document.body.classList.add("game-over");

    setTimeout(function () {
        document.body.classList.remove("game-over");
    }, 200);

    reset();

}


// RESET
function reset() {

    started = false;

    gameSeq = [];

    userSeq = [];

    level = 0;

}


// BUTTON EVENTS
let allBtns = document.querySelectorAll(".btn");

for (let btn of allBtns) {

    btn.addEventListener("click", btnPress);

}