function buscarIndice(arra, objetivo) {
    for (let i = 0; i < arra.length; i++) {
        if (arra[i] === objetivo) {
            return i;
        }

    }
    return -1;
}

console.log(buscarIndice(["js", "ts", "react", "node"], "react")); // 2