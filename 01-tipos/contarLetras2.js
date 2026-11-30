/*Dada una frase, devuelve un objeto 
con cuántas veces aparece cada palabra. */

function contarPalabras(frase) {
    const conteo = {};

    const palabras = frase.split(" ");

    for (const palabra of palabras) {
        if (palabras === "") continue;
        conteo[palabra] = (conteo[palabra] || 0) + 1;
    } return conteo;
}

console.log(contarPalabras("el gato y el perro y el pez"));
// { el: 3, gato: 1, y: 2, perro: 1, pez: 1 }
