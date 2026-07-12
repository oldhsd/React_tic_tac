import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'



 

 function App() {
  return (
   <Board/>
  );
}
function Square({value,onSquareClick}){
  

  
  return(
  
    <button onClick={onSquareClick} className="square">{value}</button>
  )
   
}
function Board(){
  const[square,setsquares]=useState(Array(9).fill(null))
  const[turn,setturn]=useState(true)
  
  function handelclick(i){
    if(square[i]||calculatewinner(square)){
      return;
    }
    const nextsquare=square.slice()
    if(turn){
    nextsquare[i] = "X";
    
    }
    else{
       nextsquare[i] = "O";
      
    }
    setsquares(nextsquare);
    setturn(!turn)
     
  }
  const winner = calculatewinner(square);
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next player: ' + (turn ? 'X' : 'O');
  }


  
  
  return(<>
  <div className="game">
  <div className="status">{status}</div>
  <div className="board-row">
    <Square value={square[0]} onSquareClick={()=>handelclick(0)}/>
    <Square value={square[1]} onSquareClick={()=>handelclick(1)}/>
    <Square value={square[2]} onSquareClick={()=>handelclick(2)}/>
  </div>
  <div className="board-row">
    <Square value={square[3]} onSquareClick={()=>handelclick(3)}/>
    <Square value={square[4]} onSquareClick={()=>handelclick(4)}/>
    <Square value={square[5]} onSquareClick={()=>handelclick(5)}/>
  </div>
  <div className="board-row">
    <Square value={square[6]} onSquareClick={()=>handelclick(6)}/>
    <Square value={square[7]} onSquareClick={()=>handelclick(7)}/>
    <Square value={square[8]} onSquareClick={()=>handelclick(8)}/>
  </div>
  </div>





  
  
  </>)
}
function calculatewinner(square){
   const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for(let i =0;i<lines.length;i++){
    const[a,b,c]=lines[i]
    if(square[a]&&square[a]==square[b]&&square[b]==square[c]&&square[c]){

    
      return square[a];
    }
   
  }
  return null;
}

    
  


export default App
