
function contarOcurrencias(arr, obj) {
    let cuenta = 0;

    for (const elemento of arr) {
        if (elemento === obj)
            cuenta += 1;
    }
    return cuenta;
}

console.log(contarOcurrencias([1, 4, 2, 2, 3, 2, 4], 4));