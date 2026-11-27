const billetera = {
    titular: "Jesur",
    saldo: 200,
};

function retirar(cuenta, monto) {
    if (monto > cuenta.saldo) {
        return "Saldo insuficiente";
    } else {
        cuenta.saldo = cuenta.saldo - monto;
    }
    return cuenta.saldo;
}

console.log(retirar(billetera, 500));