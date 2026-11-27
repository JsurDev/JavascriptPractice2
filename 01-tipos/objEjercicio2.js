
const inventario = {
    pociones: 3,
    espadas: 1,
}
let item = "pociones";
inventario[item] = inventario.pociones - 1;
console.log(inventario);
/*----------------------*/
const jugador = {
    nombre: "Jesur",
    vida: 100,
    nivel: 1,
};

function recibirDano(objetivo, cantidad) {
    objetivo.vida = objetivo.vida - cantidad;
    if (objetivo.vida < 0) {
        objetivo.vida = 0;
    }
    return objetivo.vida;
}

console.log(recibirDano(jugador, 20));
