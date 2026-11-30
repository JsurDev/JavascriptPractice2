
function contarLetras(texto) {
    const conteo = {};
    for (const letra of texto)
        if (conteo[letra]) {
            conteo[letra] += 1;
        } else { conteo[letra] = 1 }
    return conteo;
}

console.log(contarLetras("banana")); // { b: 1, a: 3, n: 2 }

/*For ..of - Recorre todo ITERABLE de js */