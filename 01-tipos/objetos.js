let nombre = "Jesur";
let anime = "Frieren";
let edad = 25;

let personaje = {
    nombre: "Jesur",
    anime: "Frieren",
    edad: 25,
};

console.log(personaje);

console.log(personaje.nombre);
console.log(personaje["anime"]);

personaje.edad = 22;

let llave = "edad";
personaje[llave] = 266;

console.log(edad);

//delete personaje.edad;
console.log(personaje);