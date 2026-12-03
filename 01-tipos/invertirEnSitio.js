function invertirEnSitio(arreglo) {
    let izqu = 0;
    let dere = arreglo.length - 1;/*length me da el número de elementos, no su posicion*/

    while (izqu < dere) {
        [arreglo[izqu], arreglo[dere]] = [arreglo[dere], arreglo[izqu]];
        izqu++;
        dere--;
    }
    return arreglo;
}

console.log(invertirEnSitio([1, 2, 3, 4])); // [4, 3, 2, 1]