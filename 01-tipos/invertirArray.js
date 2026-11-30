function invertirArray(arr) {
    const invertir = [];/*Array vacio donde guardare el INVERTIDO*/

    for (let i = arr.length - 1; i >= 0; i--) {
        invertir.push(arr[i]);
    }
    return invertir;
}

console.log(invertirArray([1, 2, 3, 4, 5, 6]));  