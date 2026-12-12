let boxes = document.querySelectorAll(".box");
let msgContainer = document.querySelector(".msgcontainer ");
let NewgameButt = document.querySelector(".NewgameButt");
let msg = document.querySelector("#msg");
let resetbutt = document.querySelector(".resetbutt");
let count = 0;
let win = false;
let turn0 = true;
let winner =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked")
        if(turn0) {
            box.innerText = "O";
        box.style.color = "blue";
            turn0 = false;
        }
        else{
box.innerText = "X";
box.style.color = "red";
turn0 = true;
        }
        box.disabled = true;
        count++;
        checkwinner();
        
    });
});
const nowinner =()=>{
    console.log("nowinner called",count,win)
if(win === false&&count===9){
msg.innerText = "Match is Draw" ;
 msgContainer.classList.remove("hide");
 
 
}

};
const checkwinner = () => {
for(let p of winner){
    console.log(boxes[p[0]].innerText)
    console.log(boxes[p[1]].innerText)
    console.log(boxes[p[2]].innerText)
let first = boxes[p[0]].innerText;
let second = boxes[p[1]].innerText;
let third = boxes[p[2]].innerText;
if(first != "" && second != "" && third != "" ){
    if(first == second && second == third){
console.log("WINNER",first);
showWinner(first);
win = true;

    }
}
}
nowinner();
};

const showWinner = (winner)=>{
    msg.innerText =`Congratulation Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledboxes();
}
const disabledboxes = () =>{
for(let box of boxes){
    box.disabled = true;
}
}
const enabledboxes = () =>{
for(let box of boxes){
    box.disabled = false;}
    msgContainer.classList.add("hide");
}
const newgame = () => {
turn0 = true;
enabledboxes(); 
for(let box of boxes){
box.innerText = "";
count =0;
win = false;
}}
NewgameButt.addEventListener("click",newgame);
resetbutt.addEventListener("click",newgame);
