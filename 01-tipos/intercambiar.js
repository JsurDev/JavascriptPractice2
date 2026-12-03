const arra = [10, 20, 30, 40];

function intercambio(arra, index1, index2) {
    [arra[index1], arra[index2]] = [arra[index2], arra[index1]]
}

intercambio(arra, 0, 3);
console.log(arra); // [40, 20, 30, 10]