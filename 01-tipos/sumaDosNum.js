function sumarPares(numeros) {
    let suma = 0;

    for (let num of numeros) {
        if (num % 2 === 0) {
            suma += num;
        }
    }
    return suma;
}

console.log(sumarPares([1, 2, 3, 4, 5, 6])); // 12