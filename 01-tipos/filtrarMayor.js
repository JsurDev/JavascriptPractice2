

function filtrarMayores(numeros, minimo) {
    const resultado = [];
    for (let num of numeros) {
        if (num > minimo) {
            resultado.push(num);
        }
    }
    return resultado;
}

console.log(filtrarMayores([10, 3, 25, 8, 50], 10)); // [25, 50]