
let i = 0;
while (i < 6) {
  i++;
  if (i === 2) {
    continue; 
  }
  if (i === 4) {
    break;
  }
  console.log(i);
}
const numeros = [3, 8, 12, 5, 20];
for (const n of numeros) {
  if (n > 10) {
    console.log("Primer número mayor a 10:", n);
    break;
  }
}

