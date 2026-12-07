//Esto es un comentario en español
/* Esto es un comentario de varias líneas en español
Puedes escribir aquí cualquier cosa que quieras comentar
y no afectará el funcionamiento del código.
*/
/**
 * Comentario uno
 * Comentario dos
 * Comentario tres
 */
let numero = 42; // Esto es un numero
console.log(numero); 
let animal ={
    nombre: "Perro",
    edad: 5,
    raza: "Labrador",
    color: "Marrón"
};
console.log(animal);
console.log (animal.nombre);
console.log (animal["raza"]);
animal.edad = 6; // Cambiando la edad del animal
console.log(animal.edad);
animal.raza = "Buddyg"; // Cambiando la edad del animal
console.log(animal.raza);
animal["nombre"]="Gato";
console.log (animal["nombre"]);
/**Lo siguiente es como añadir una propiedad */
let propiedad_1="Equipo";
animal[propiedad_1] = "Mamiferos";
console.log(animal);
/**Para borrar */
delete animal.color;
console.log (animal);
/*Esto es un array*/
let animales= ["perro", "gato", "lemur"];
console.log(animales[2]);

animales[3]="conejo";
console.log(animales);

animales[10]="jichi";

console.log (animales[7]);
console.log (typeof animales);
