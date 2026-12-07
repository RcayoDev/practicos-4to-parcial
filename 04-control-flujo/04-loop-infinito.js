
let i = 0;
while (i < 10) {
  console.log(i);
  i++; 
}


let vueltas = 0;
while (true) {
  vueltas++;
  if (vueltas >= 5) {
    break;
  }
}
console.log("Salió del while(true) tras", vueltas, "vueltas");
