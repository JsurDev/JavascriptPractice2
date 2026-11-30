const cuentaSuscripcion = {
    usuario: "Jesur",
    saldo: 100,
    activa: true,
    intentosFallidos: 0,
};

function procesarPago(cuenta, costo) {
    if (!cuenta.activa) {
        return "Cuenta inactiva";
    } else if (costo > cuenta.saldo) {
        cuenta.intentosFallidos += 1;
        return "Saldo insuficiente";
    } else {
        cuenta.saldo = cuenta.saldo - costo;
    }
    return cuenta.saldo;
}

console.log(procesarPago(cuentaSuscripcion, 10000));




