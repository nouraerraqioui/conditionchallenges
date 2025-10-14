const prompt = require("prompt-sync")();
let a = prompt("entrer le nombre ");
switch(true){
case (a>=90 && a<100):
console.log("Note : A");
break;
case (a >= 80 && a <= 89 ):
console.log("Note : B");
break;
case ( a >= 70 && a <= 79  ):
console.log("Note : C");
break;
case (a >=60 && a <=69):
console.log("Note : D");
break;
case (a<60):
console.log("Note : F");
break;
}