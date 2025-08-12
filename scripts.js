let ispaused = false;

document.getElementById("pauseBtn").addEventListener("click",()=>{
    ispaused = !ispaused;
    document.getElementById("pauseBtn").innerText = ispaused ? "resume" : "pause";
});

const canvas= document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let box = 20;
let snake = [{x : 9 * box, y : 9 * box}];
let direction;
let food ={
    x : Math.floor(Math.random() * 20) * box,
    y : Math.floor(Math.random() * 20) * box
}
let score=0;

document.addEventListener("keydown", changeDirection);

function changeDirection(event){
    if(event.key==="ArrowUp" && direction !== "down"){
        direction = "up";
    }
    else if(event.key==="ArrowDown" && direction !== "up"){
        direction = "down";
    }
    else if(event.key==="ArrowLeft" && direction !== "right"){
        direction ="left";
    }
    else if(event.key==="ArrowRight" && direction !== "left"){
        direction = "right";
    }
}
 function draw(){
    if (ispaused) {
        ctx.fillStyle = "white";
        ctx.font = "30px Arial";
        ctx.fillText("PAUSED", canvas.width / 2 - 50, canvas.height / 2);
        return; // Skip rest of the logic
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    snake.forEach((part, index) => {
        ctx.fillStyle= index===0 ? "green" : "blue";
        ctx.fillRect(part.x, part.y, box, box);
    });

    ctx.fillStyle = "red";
    ctx.fillRect(food.x,food.y,box,box);
    let headX= snake[0].x;
    let headY= snake[0].y;

    if(direction === "up") headY -= box;
    if(direction === "down") headY += box;
    if(direction === "left") headX -=box;
    if(direction === "right") headX +=box;

    if(headX === food.x && headY == food.y){
        score++;
        food ={
            x : Math.floor(Math.random() * 20) * box,
            y : Math.floor(Math.random() * 20)* box
        };

    }else{
        snake.pop();
    }
    let newHead = { x: headX, y : headY};
    if(headX <0 || headY <0 || headX >= canvas.width || headY >= canvas.height || collision (newHead,snake)){
        clearInterval(game);
        alert("Game Over! Score: " + score);
    }
  snake.unshift(newHead);
  // Score
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 20);   
}

function collision(head, array) {
    return array.some(part => part.x === head.x && part.y === head.y);
}

let game = setInterval(draw, 100);
