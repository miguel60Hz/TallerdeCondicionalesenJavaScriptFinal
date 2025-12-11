let edad_persona = prompt("Por favor, ingresa tu edad:");

let edad = parseInt(prompt("¿Cuál es tu edad?"));

let descuento = 0;

if (edad < 12) {
    descuento = 50;
} else if (edad >= 13 && edad <= 18) {
    descuento = 25;
} else {
    descuento = 0;
}

console.log(`Edad: ${edad} años`);
console.log(`Descuento aplicado: ${descuento}%`);