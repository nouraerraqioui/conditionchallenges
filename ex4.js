const prompt = require("prompt-sync")();
let a = prompt("entrer le  nombre a ");
let b = prompt("entrer le  nombre b ");
if(a>b){
     console.log( "le plus grand est a :" +a )
}
else{
     console.log( "le nombre le plus grand est b :"+b)
}
