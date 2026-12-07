// ejercicio 9
// let numero = 20;

// while (numero >= 1) {
//   console.log(numero);
//   numero --;
// }
// console.log

//ejercicio 10

// let intentos = 3
// while(intentos >= 1){
  // let contraseña = Number (prompt("ingrese contraseña"));
//   if (contraseña == 123 ) {
//     console.log("contraseña coorrecta ingresaste")
//     break;
//   }
//   intentos --;
//   console.log("incorecta, intentos restantes", intentos);
// }
//     console.log("se te acabo los intentos")

//ejercicio11
// function mostrarUniversidad (){
//   console.log("utepsa")
// }
// mostrarUniversidad();

//ejercicio 12
// function mostrarNombre(nombre) {
//   console.log("nombre:" + nombre)
// }

// mostrarNombre("rodrigo")

//ejercicio13

// let numer1 = Number (prompt("ingrese primer numero"));
// let numer2 = Number (prompt("ingrese segundo numero"));
// console.log(sumar(numer1,numer2))
// function sumar(a ,b) {
//   return a+b;
// }

//ejercicio14

// function calcularArea(base, altura) {
//   return (base*altura)/2;
// }
// let base = Number (prompt("ingrese base "));
// let altura = Number (prompt("ingrese altura "));
// console.log(calcularArea(base, altura));

//ejercicio 15

function evaluacionNota(nota) {
  return nota >= 61
}
let reprobados = 0;
let aprobados = 0;
let cantidad = Number(prompt("Cantidad de estudiantes"));

for (let i = 1; i <= cantidad; i++) {
  let nota = Number (prompt("ingrese la nota del estudiantes numero: ", i)) ;
  if (evaluacionNota(nota)) {
    aprobados ++;
  }
  else{
    reprobados++;
  }
}
console.log("reprobados: ", reprobados);
console.log("aprobados: ", aprobados);