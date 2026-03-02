let tasks = [
"Practice JavaScript",
"Revise Concepts",
"Build Mini Project",
"Take Short Break",
"Watch Coding Tutorial"
];

function makeDecision(){

let randomIndex =
Math.floor(Math.random() * tasks.length);

let decision = tasks[randomIndex];

let output =
document.getElementById("result");

if(decision){
output.innerText =
"Suggested Task: " + decision;
}
else{
output.innerText =
"No task available";
}

}