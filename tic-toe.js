let turn = true ;
let x = [] ;
let y = [];
let num = 0 ;
let scorex = 0;
let scorey = 0 ;
let game_end = false ;
let sx = document.querySelector(".x");
let sy = document.querySelector(".y");
let win_pat = [[1,2,3] , [4,5,6] ,[7,8,9] , [1,4,7] ,[2,5,8] , [3,6,9] , [1,5,9] ,[3,5,7]];

let  grid = document.querySelectorAll(".box");
let h3 = document.querySelector("h3");
// click function work 
 // 1 check if box is already clicked or not and is game end or not.
 // if not cliked then click add texet increment count push and check 

function click(box){
    if(box.innerText == "" && !game_end){
        if(turn){
            box.innerText = "X" ;
        num++ ;
        x.push(Number(box.id));
        box.style.color = "red";
         
        checkWhoWin(box);
        if(!game_end){
             h3.innerText = "Now its Y turn " ;
              
        }
        
      
        }
        else{
             box.innerText = "Y" ;
        num++ ;
        y.push(Number(box.id));
        box.style.color = "black";
        checkWhoWin(box);
       
        if(!game_end){
             h3.innerText = "Now its X turn " ;
              
        }
       

        }
        turn = !turn ;
    }
    
}
function checkWinner(a , b){
      for(let win of win_pat){
        if(a.includes(win[0]) && a.includes(win[1]) && a.includes(win[2])) {
             if(b==="X"){
                h3.innerHTML = `congratulations X win.\n press any key to start again` ;
                scorex++ ;
                sx.innerText = `Player X scores : ${scorex}`
             }
             else{
                h3.innerHTML = `congratulations Y win.\n press any key to start again` ;
                scorey++ ;
                 sy.innerText = `Player Y scores : ${scorey}`
             }
             game_end = true ;
            
             break ;
         
          
        }
    
}

}
function checkWhoWin(b){
    if(b.innerText == "X"){
        checkWinner(x , "X");
      
    }
    else{
       checkWinner(y , "Y");
   
} 
 if(num>=9 && !game_end){
     game_end = true ;
        h3.innerHTML = "Oh It's draw \n press any key to start again."
    }
}
function restart(){
   if(game_end == true){
     for(let g of grid ){
        g.innerText = "" ;
       
        
    }
     game_end = false ;
        x = [] ;
        y = [] ;
        turn = true ;
        num = 0 ;
        h3.innerText = "Start to play a game" ;
   }

}
document.addEventListener("keydown" ,restart);

function box(e){
    
   
    click(e.target);

}
for(let g of grid){
    g.addEventListener("click" , box);
}
