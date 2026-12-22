let total = 0;

let seguirComprando = true;

function solicitarPrecio(mensaje) {
    let precio = prompt(mensaje);
    return precio;
}

const procesarPrecio = function(precio) {
    precio = parseFloat(precio);

    if (Number.isNaN(precio)) {
        console.log("Precio inválido. Por favor, ingrese un número.");
        return NaN;
    } else {
        return precio;
    }
};

const clasificarCompra = (total) => {
    if (total < 5000) {
        return "Compra pequeña";
    } else if (total >= 5000 && total <= 10000) {
        return "Compra mediana";
    } else {
        return "Compra grande";
    }
};

function mostrarResultado(total, clasificacion) {
    console.log("Total de la compra: " + total);
    console.log(clasificacion);

    alert("Total de la compra: " + total + "\n" + clasificacion);
}

// Algoritmo principal
do {
    let precio = solicitarPrecio("Ingrese el precio del producto (solo números):");

    let precioProcesado = procesarPrecio(precio);

    if (Number.isNaN(precioProcesado)) {
        seguirComprando = false;
    } else {
        total = total + precioProcesado;
        console.log("Total acumulado: " + total);

        seguirComprando = prompt("¿Quiere seguir comprando? (si/no)");

        if (seguirComprando === "si") {
            seguirComprando = true;
            console.log("Seguir comprando");
        } else {
            seguirComprando = false;
            console.log("Dejar de comprar");
        }
    }

} while (seguirComprando);

let clasificacion = clasificarCompra(total);

mostrarResultado(total, clasificacion);