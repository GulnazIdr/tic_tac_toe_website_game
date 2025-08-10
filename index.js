let cells = document.querySelectorAll("#tic-tac-toe td");

const isWin = (argCells) =>{
    let pairs = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [2,4,6],
        [0,4,8],
    ];

    for(let pair of pairs){
        if(argCells[pair[0]].textContent == argCells[pair[1]].textContent && 
           argCells[pair[1]].textContent == argCells[pair[2]].textContent &&
           argCells[pair[0]].textContent != ""
          ) {
            return true;
          }
    }
    return false;
}


const start = (argCells) =>{
    let i = 0;
    for(let cell of argCells){
        cell.addEventListener("click", function turn(){
            cell.textContent = ["X","0"][i % 2];
            cell.removeEventListener("click",turn);

            if(isWin(argCells)){
                setTimeout(() =>alert(`Победа ${cell.textContent}`));
            }else if(i == 8){
                setTimeout(() => alert("Ничья"));
            }

            i++;


            // if (i % 2 == 0){
            //     cell.textContent = "X";
            //     cell.removeEventListener("click",turn);
            //     if(isWin(argCells)){
            //         setTimeout(() =>alert("Победа X!"));
            //     }else if(i == 8){
            //         setTimeout(() => alert("Ничья"));
            //     }

            // }else{
            //     cell.textContent = "0";
            //     cell.removeEventListener("click",turn);
            //     if(isWin(argCells)){
            //         setTimeout(() => alert("Победа 0!"));
            //     }else if(i == 8){
            //         setTimeout(() => alert("Ничья"));
            //     }
            // }

            // i++;
        });
    }
};

start(cells);




