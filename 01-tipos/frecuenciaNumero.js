/*Dado un array de números, 
devuelve un objeto con cuántas 
veces aparece cada número. */

function contarNumeros(parametro) {
    const cuenta = {};

    for (const digito of parametro) {
        cuenta[digito] = (cuenta[digito] || 0) + 1;
    }
    return cuenta;
}


//console.log(contarNumeros([5, 5, 5]));  // esperado: { '5': 3 }
console.log(contarNumeros([])); // esperado: {}
