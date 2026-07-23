function obtenerIVA(precio) {
    return precio * 0.19;
}

let precio = 100;

console.log(`EL IVA es ${obtenerIVA(precio)}`);