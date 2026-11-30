const almacen = {
    cpu: 5,
    ram: 8,
    disco: 2,
};

function usarRecurso(stock, recurso, cantidad) {
    if (stock[recurso] === undefined) {
        return "El recurso no existe"
    } else if (cantidad > stock[recurso]) {
        return "Stock insuficiente"
    } else { stock[recurso] -= cantidad }
    return stock[recurso]
}

console.log(usarRecurso(almacen, "cpu", 4));