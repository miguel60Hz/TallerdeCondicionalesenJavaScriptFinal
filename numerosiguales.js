let num1 = prompt("Ingresa el primer número:");
let num2 = prompt("Ingresa el segundo número:");

num1 = parseInt(num1); 
num2 = parseInt(num2); 

if (num1 > num2) {

  console.log(`El número ${num1} es mayor que ${num2}`);
} else if (num2 > num1) {

  console.log(`El número ${num2} es mayor que ${num1}`);
} else {

  console.log("Los dos números son iguales.");
}