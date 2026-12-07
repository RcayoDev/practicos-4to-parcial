
const user = {
  id: 1,
  name: "Chanchito feliz",
  age: 25,
};

for (const prop in user) {
  console.log(prop, user[prop]); // clave y valor
}
const animales = ["Chanchito", "Dragón", "Perrito"];
for (const indice in animales) {
  console.log(indice, animales[indice]);
}
