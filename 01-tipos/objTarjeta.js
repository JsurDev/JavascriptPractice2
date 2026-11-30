
const tarjeta = {
    titular: "Jesur",
    saldo: 150,
    bloqueada: false,
};

function cobrar(tarjetaObj, monto) {
    if (tarjetaObj.bloqueada) {
        return "Tarjeta Bloqueada";
    } else if (monto > tarjetaObj.saldo) {
        return "Fondos Insuficientes";    
    } else {
        tarjetaObj.saldo = tarjetaObj.saldo - monto;
    }
    return tarjetaObj.saldo;
}


console.log(cobrar(tarjeta, 100))