const board = document.querySelector(".board");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const gameMessage = document.getElementById("gameMessage");
const messageText = document.getElementById("messageText");
const restartBtn = document.getElementById("restartBtn");
const blockSize = 25;

const cols = Math.floor(board.clientWidth / blockSize);
const rows = Math.floor(board.clientHeight / blockSize);

let score = 0;
let seconds = 0;

let direction = "right";

let snake = [
 {x:5,y:5},
 {x:4,y:5},
 {x:3,y:5}
];

let food = {
 x:10,
 y:10
};






for(let i=0;i<rows*cols;i++){
 const block = document.createElement("div");
 block.classList.add("block");
 board.appendChild(block);
}



const blocks = document.querySelectorAll(".block");




function draw(){

 blocks.forEach(b=> b.style.background="");


 snake.forEach(segment=>{
   const index = segment.y * cols + segment.x;
   blocks[index].style.background = "lime";
 });


 const foodIndex = food.y * cols + food.x;
 blocks[foodIndex].style.background = "red";
}



function moveSnake(){

 const head = snake[0];
 let newHead;

 if(direction==="right"){
   newHead={x:head.x+1,y:head.y};
 }

 if(direction==="left"){
   newHead={x:head.x-1,y:head.y};
 }

 if(direction==="up"){
   newHead={x:head.x,y:head.y-1};
 }

 if(direction==="down"){
   newHead={x:head.x,y:head.y+1};
 }

 if(
  newHead.x<0 ||
  newHead.x>=cols ||
  newHead.y<0 ||
  newHead.y>=rows
 ){
   endGame("Game Over");
 }


 snake.unshift(newHead);


if(newHead.x === food.x && newHead.y === food.y){

   score++;
   scoreEl.textContent = score;

   if(score === 20){
      endGame("🎉You Win!");
      return;
   }

   generateFood();

}else{

   snake.pop();

}
}



function generateFood(){

 food.x = Math.floor(Math.random()*cols);
 food.y = Math.floor(Math.random()*rows);

}



function gameLoop(){

 moveSnake();
 draw();

}

const gameInterval = setInterval(gameLoop,200);



document.addEventListener("keydown",e=>{

 if(e.key==="ArrowUp" && direction!=="down"){
  direction="up";
 }

 if(e.key==="ArrowDown" && direction!=="up"){
  direction="down";
 }

 if(e.key==="ArrowLeft" && direction!=="right"){
  direction="left";
 }

 if(e.key==="ArrowRight" && direction!=="left"){
  direction="right";
 }

});



setInterval(()=>{

 seconds++;

 let min = Math.floor(seconds/60);
 let sec = seconds % 60;

 timeEl.textContent =
 `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

},1000);

function endGame(msg){

 clearInterval(gameInterval);

 messageText.textContent = msg;

 gameMessage.classList.remove("hidden");

}
restartBtn.addEventListener("click",()=>{
 location.reload();
});
