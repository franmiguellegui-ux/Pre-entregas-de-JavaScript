let total = 0;

let seguirComprando = true;

do{
let precio = prompt("Ingrese precio del producto (solo numeros):");
precio = parseFloat(precio);

console.log(precio);
console.log(typeof precio);

if (Number.isNaN(precio)) {
    seguirComprando = false;
    console.log("Precio inválido. Por favor, ingrese un número.");
} else {
    total = total + precio;
    console.log(total);

    seguirComprando = prompt("quiere seguir comprando? (si/no)");

if (seguirComprando === "si") {
    seguirComprando = true;
    console.log("seguir comprando");
} else {
    seguirComprando = false;
    console.log("dejar de comprar");
}
}

 } while (seguirComprando);

 console.log("Total de la compra: " + total);

 if (total < 5000) {
    console.log("Compra pequeña");
 } else if (total >= 5000 && total <=10000) {
    console.log("Compra mediana");
 } else {
    console.log("Compra grande");
 }