// --------------------------
// CANVAS SETUP
// --------------------------
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// --------------------------
// IMAGES
// --------------------------
const bgImg = new Image();
bgImg.src = "background.png";

const birdImg = new Image();
birdImg.src = "bird.png";

const topPipeImg = new Image();
topPipeImg.src = "pipeTop.png";

const bottomPipeImg = new Image();
bottomPipeImg.src = "pipeBottom.png";

// --------------------------
// GAME VARIABLES
// --------------------------
let birdX = 50;
let birdY = 150;
let gravity = 0.4;
let velocity = 0;
let jumpPower = -7;

let pipes = [];
const pipeWidth = 60;
const pipeGap = 150;

let frame = 0;
let score = 0;
let gameOver = false;

// Restart Button
const restartBtn = document.getElementById("restartBtn");

// --------------------------
// JUMP FUNCTION
// --------------------------
function jump() {
    if (!gameOver) {
        velocity = jumpPower;
    } else {
        resetGame();
    }
}

// --------------------------
// INPUT / CONTROLS
// --------------------------

// Desktop: spacebar
document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault(); // prevent scrolling
        jump();
    }
});

// Desktop: mouse click
document.addEventListener("mousedown", () => {
    jump();
});

// Mobile: touch
document.addEventListener("touchstart", () => {
    jump();
});

// Restart button
restartBtn.onclick = () => {
    resetGame();
};

// --------------------------
// CREATE PIPE FUNCTION
// --------------------------
function createPipe() {
    const topH = Math.floor(Math.random() * 200) + 50;
    const bottomH = canvas.height - topH - pipeGap;

    pipes.push({
        x: canvas.width,
        topY: 0,
        topH: topH,
        bottomY: canvas.height - bottomH,
        bottomH: bottomH,
        passed: false
    });
}

// --------------------------
// DRAW PIPES
// --------------------------
function drawPipes() {
    pipes.forEach(pipe => {
        ctx.drawImage(topPipeImg, pipe.x, pipe.topY, pipeWidth, pipe.topH);
        ctx.drawImage(bottomPipeImg, pipe.x, pipe.bottomY, pipeWidth, pipe.bottomH);
    });
}

// --------------------------
// UPDATE GAME
// --------------------------
function update() {
    if (gameOver) return;

    velocity += gravity;
    birdY += velocity;

    // create pipes
    if (frame % 120 === 0) {
        createPipe();
    }

    // move pipes
    pipes.forEach(pipe => {
        pipe.x -= 3;

        if (!pipe.passed && pipe.x + pipeWidth < birdX) {
            score++;
            pipe.passed = true;
        }

        if (
            birdX + 34 > pipe.x &&
            birdX < pipe.x + pipeWidth &&
            (birdY < pipe.topH || birdY + 24 > pipe.bottomY)
        ) {
            gameOver = true;
            restartBtn.style.display = "block";
        }
    });

    if (birdY + 24 > canvas.height || birdY < 0) {
        gameOver = true;
        restartBtn.style.display = "block";
    }

    pipes = pipes.filter(pipe => pipe.x + pipeWidth > 0);

    frame++;
}

// --------------------------
// DRAW EVERYTHING
// --------------------------
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // background
    ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

    // bird
    ctx.drawImage(birdImg, birdX, birdY, 34, 24);

    // pipes
    drawPipes();

    // score
    ctx.font = "30px Arial";
    ctx.fillStyle = "white";
    ctx.fillText(score, 20, 40);

    if (gameOver) {
        ctx.font = "40px Arial";
        ctx.fillStyle = "red";
        ctx.fillText("GAME OVER", canvas.width/2 - 120, canvas.height/2);
    }
}

// --------------------------
// GAME LOOP
// --------------------------
function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();

// --------------------------
// RESET GAME
// --------------------------
function resetGame() {
    birdY = 150;
    velocity = 0;
    pipes = [];
    score = 0;
    frame = 0;
    gameOver = false;
    restartBtn.style.display = "none";
}
