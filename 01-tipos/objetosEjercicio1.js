
let mision = {
    titulo: "Recolectar hierbas",
    dificultad: "Baja",
    recompensa: 150,
    completada: false,
}

/*Cambio el valor  */
mision.completada = true;

/*guardo "recompensa" como string*/
prop = "recompensa";
/*busco el valor del string en el obj 
mision y asigno a ese str el valor de la suma*/
mision[prop] = mision.recompensa + 50;

mision.ubicacion = "Bosque del Norte";
console.log(mision);


delete mision.dificultad;

console.log(mision.completada);
console.log(mision.recompensa);
console.log(mision);

console.log(typeof "recompensa");        // "string"
console.log(typeof mision.recompensa);   // "number"
console.log(typeof mision.titulo);   // "string"