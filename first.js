let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");


let turn0=true;
let count = 0;

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame=()=>{
    enableBoxes();
    turn0=true;
    count=0;
   
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turn0){
            box.innerHTML="O";
            box.classList.add("O");
            turn0=false;
        }
        else{
            box.innerHTML="X";
            box.classList.add("X"); 
            turn0=true;
        }
        box.disabled = true;
        count++;

        checkWin();
    });
});


const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerHTML="";
          box.classList.remove("O");
        box.classList.remove("X");
        }
}
const showWinner = (winner) => {
    window.location.href = `result.html?result=winner&player=${winner}`;
};

const showDraw = () => {
    window.location.href = "result.html?result=draw";
};
const checkWin = () => {

    for (let pattern of winPatterns) {

        let box1 = boxes[pattern[0]].innerHTML;
        let box2 = boxes[pattern[1]].innerHTML;
        let box3 = boxes[pattern[2]].innerHTML;

        if (box1 !== "" && box1 === box2 && box2 === box3) {

            showWinner(box1);

            return;
        }
    }

    // If no winner was found and all 9 moves are played
    if (count === 9) {
        showDraw();
    }
};


reset.addEventListener("click",()=>{
    resetGame();
} );