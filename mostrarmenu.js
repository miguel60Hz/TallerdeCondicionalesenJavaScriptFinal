let operaciones= prompt("ingresa su operacion:resta,suma,divicion,multiplicacion");

let numero1= prompt("digite el primer numero");
let numero2= prompt("digite el segundo numero");
if (operaciones =="suma"){
    console.log("su resultado es; "+(numero1 +numero2));
} else if (operaciones =="resta"){
    console.log("su resultado es; "+(numero1-numero2));
} else if (operaciones == "multiplicar"){
    console.log("su resultado es; "+(numero1*numero2));
} else if (operaciones == "dividir"){
    console.log("su resultado es; "+(numero1/numero2));
} else {
    console.log("operacion invalida");
} 