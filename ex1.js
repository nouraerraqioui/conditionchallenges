const prompt = require("prompt-sync")();
let nombre = prompt("entrer le nombre ");
if(nombre%2===0){
console.log("le nombre et pair");
}
else 
{
    console.log("le nombre et impair");
}