import { useState } from 'react';
import './App.css'

function Tiktaktoe() {
  
   const [board,setboard]=useState([
    ["","",""],
    ["","",""],
    ["","",""]
   ]);
   
   const [player,setplayer]=useState(true);

   const won=whoWon(board);

   const [history,sethistory]=useState([
    [0,board,true]
   ]);

  
    function clickhandler(i,j){

     if(won){
     return ;
     }
     const newboard=[
       [board[0][0],board[0][1],board[0][2]],
       [board[1][0],board[1][1],board[1][2]],
       [board[2][0],board[2][1],board[2][2]]
     ]
    
     if(newboard[i][j]===""){

       newboard[i][j]=player?"X":"O";

       setboard(newboard);
       const boardcopy=newboard.map(row=>[...row]);
       sethistory(pre=>[...history,[history.length,boardcopy,!player]]); 
       setplayer(!player);
       historytable();
     }
  
    }
   

    function reset(){

       const newboard=[
            ["","",""],
            ["","",""],
            ["","",""]
        ];
        
        setboard(newboard);

        setplayer(true);
        
        sethistory([[0,newboard,true]]);
    

    }
    
    function historytable(){
        const his=[];
           for(let i=0;i<history.length;i++){
            let content=history[i][0]===0?"start of game":`move no. ${history[i][0]}`;
            his.push(
                
                <li key={i}><button className='listbutton'onClick={()=>{setboard(history[i][1]);setplayer(history[i][2])}}>{content}</button></li>
            )
           }
           return (his);
    }
   
return(
  <div className='box'>
  
  <div className='game'>
    <h3>{won?`Player Won:${won}`:`Next Player :${player?"1":"2"}`}</h3>
    
    <div className='board'>
      <button className='b1' onClick={()=>clickhandler(0,0)}>{board[0][0]}</button><button className='b1' onClick={()=>clickhandler(0,1)}>{board[0][1]}</button><button className='b1' onClick={()=>clickhandler(0,2)}>{board[0][2]}</button>
      <button className='b1' onClick={()=>clickhandler(1,0)}>{board[1][0]}</button><button className='b1' onClick={()=>clickhandler(1,1)}>{board[1][1]}</button><button className='b1' onClick={()=>clickhandler(1,2)}>{board[1][2]}</button>
      <button className='b1' onClick={()=>clickhandler(2,0)}>{board[2][0]}</button><button className='b1' onClick={()=>clickhandler(2,1)}>{board[2][1]}</button><button className='b1' onClick={()=>clickhandler(2,2)}>{board[2][2]}</button>
    </div>
    <button className='b2' onClick={()=>{console.log("reset button clicked");reset();}}>reset board</button>
  </div>
  <div className='history'>
      Move History
    <ul>{historytable()}</ul>
  </div>
  
  </div>
  );
}


function whoWon(newboard){

      const line=[
        [[0,0],[0,1],[0,2]],
        [[1,0],[1,1],[1,2]],
        [[2,0],[2,1],[2,2]],
        [[0,0],[1,0],[2,0]],
        [[0,1],[1,1],[2,1]],
        [[0,2],[1,2],[2,2]],
        [[0,0],[1,1],[2,2]],
        [[0,2],[1,1],[2,0]]
      ]
      for(let i=0;i<line.length;i++){

      const [a,b,c]=line[i];

      if(newboard[a[0]][a[1]]!==""){

        if(newboard[a[0]][a[1]]===newboard[b[0]][b[1]]&&newboard[a[0]][a[1]]===newboard[c[0]][c[1]]){

          return newboard[a[0]][a[1]];

        }

      }
    
    }
      return "";

}


export default Tiktaktoe;