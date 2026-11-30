
function obtenerMaximo(numeros) {

    if (numeros.length === 0) {
        return null
    }

    let max = numeros[0];//recorre el array desde la posicion 0.

    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] > max) {
            max = numeros[i]
        }
    }
    return max;
}

console.log(obtenerMaximo([-10, -3, -50]));     // -3
//console.log(obtenerMaximo([12, 45, 7, 89, 23])); // 89

