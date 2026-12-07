
console.log("--- while con i = 2 y condición i < 2 ---");
let a = 2;
while (a < 2) {
  if (a % 2 == 0) {
    console.log("Número par", a);
  }
  a++;
}

console.log("--- do while con i = 2 y condición i < 2 ---");
let b = 2;
do {
  if (b % 2 == 0) {
    console.log("Número par", b); // SÍ imprime 2
  }
  b++;
} while (b < 2);
