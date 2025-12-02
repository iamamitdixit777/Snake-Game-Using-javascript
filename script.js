const board = document.querySelector('.board');
const blockheight = 50;
const blockwidth=  50;
const cols = Math.floor(board.clientWidth/blockwidth);
const rows = Math.floor(board.clientHeight/blockheight);
let intervalid= null;
const blocks = [];
let  snake = [{x:1,y:3},];
let food  =  {x:Math.floor(Math.random()*rows ),y:Math.floor(Math.random()*cols)}
let direction = "down";

const startbutton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const statgamemodal = document.querySelector('.start-game');
const gameovermodal = document.querySelector('.game-over');
const restartButton = document.querySelector('.btn-restart')
const  highScoreElement= document.querySelector('#high-score');
const scoreElement  = document.querySelector('#score');
const timeElement = document.querySelector('#time')

let highscore = localStorage.getItem("highscore")||0;

let timeintervalID= null;
let score = 0;
let time  = `00-00`;
highScoreElement.innerText = `${highscore}`
scoreElement.innerText = `${score}`;
timeElement.innerText = `${time}`


for(let row = 0 ;row<rows; row++){
    for(let col = 0;col<cols; col++){
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}
  

//for giving directions 

   function render(){

    let head = null;
      
    blocks[`${food.x}-${food.y}`].classList.add("food");

    if(direction === 'left' ){
        head = { x: snake[0].x , y:snake[0].y-1 }
        
    }
    else if(direction ==='right'){
        head = {x:snake[0].x,y:snake[0].y+1}
        
    }
    else if(direction==='up'){
         head = {x:snake[0].x-1,y:snake[0].y}
        
    }

    else if(direction==='down') {
         head = {x:snake[0].x+1,y:snake[0].y}
        
    }
    
    snake.forEach((segment)=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });


             //game over 
     if(head.x<0 ||head.x>=rows||head.y<0||head.y>=cols){
           
           clearInterval(intervalid);
           modal.style.display ='flex';
           statgamemodal.style.display='none'
           gameovermodal.style.display='flex';
           time  = `00-00`;
           timeElement.innerText =  `${time}`;
           return;

         }

     
         //Food consume logic 
    if(head.x==food.x && head.y==food.y)
        {
         
         blocks[`${food.x}-${food.y}`].classList.remove("food");
         food  =  {x:Math.floor(Math.random()*rows ),y:Math.floor(Math.random()*cols)}
         snake.unshift(head);
        
         score++;
         scoreElement.innerText =`${score}`;
         if(highscore < score){
               highscore = score;
               highScoreElement.innerText = `${highscore}`;
               localStorage.setItem("highscore",highscore.toString());
           }

          }

        snake.unshift(head);
        snake.pop();

        snake.forEach((segment)=>{
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
          });
}

// welcome logic start button 
startbutton.addEventListener("click", (event)=>{
    modal.style.display ='none';
    intervalid=setInterval(()=>{render() },300)
    timeintervalID = setInterval(()=>{
        let[min,sec] = time.split("-").map(Number);

        if(sec==59){
            min+=1;
            sec = 0;

        }
        else{
            sec++;
        }
        time  = `${min}-${sec}`;
        timeElement.innerText = `${time}`
    },1000)
})



// restart game logic 
restartButton.addEventListener("click",restartGame)

function restartGame(){
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        snake.forEach((segment)=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
        
    });

      modal.style.display='none';
      direction='down';
      score = 0;
      time  =  `00-00`;
      scoreElement.innerText = `${score}`;
      snake = [{x:1,y:3}];
      food  =  {x:Math.floor(Math.random()*rows ),y:Math.floor(Math.random()*cols)} 
      intervalid=setInterval(()=>{
        render()
    },300); 
}

//for setting directions 
addEventListener("keydown",(event)=>{

     if(event.key=='ArrowLeft'){
        direction='left';
     
     } 
     else if(event.key=='ArrowRight'){
        direction='right';
     }

     else  if(event.key=='ArrowUp'){
        direction='up';
        
     }
     else  if(event.key=='ArrowDown'){
        direction='down';
       
     }
})
