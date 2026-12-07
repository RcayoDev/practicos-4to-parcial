//ejercicio 1
/**conprueba si una edad almaeccnada en una variable es mayor de edad, es decir, que su valor sea sea mayor de 18 si es asi imrpime el texto eres mayor de edad de caso contrario imprime el texto no eres mayor de edad */

// let edad = 19;

// if (edad > 18) {
//   console.log("eres mayor de edad");

// }
// else{
//   console.log("eres menor de edad")
// }

//ejercicio2
/**dada una nota almacenada en una variable, imprime su equivaente: 
 * --, mayor o igual a cero pero menor que 5 , SUSPENSO
 * -- mayor o igual a 5 pero menor que 6 , SUFICIENTE 
 * -- MAYOR O IGUAL A 6 PERO MENOR QUE 7, BIEN ,
 * -- mayor o igual a 7, pero menor que 9 , NOTABLE, 
 * --mayor o igual a 9 pero menor o igual a 10 , SOBRESALIENTE, 
 * --en cualquiere otro caso, imprimir el texto : NOTA NO VALIDA 
 */

// let nota = 10;
// if (nota >= 0 && nota < 5) {
//   console.log("Suspenso")
// }
// else if (nota >=5 && nota <6) {
//   console.log ("Suficiente");
// }
// else if (nota >= 6 && nota < 7) {
//   console.log("Bien");

// }
// else if (nota >= 7 && nota < 9) {
//   console.log("Notable");

// }
// else if (nota >= 9 && nota <= 10) {
//   console.log("Sobresaliente"); 
// }
// else{
//   console.log("nota no valida");
// }

//ejercicito 3
/** existen 2 variables una con un nombre y otra con un apellido. primero a de comprovbar el nombre , si es igual a daniel, se comprueba el apellido, si es igual a ramos, se imprime por pantalla el texto nombre y apellido corectos. en caso de que e nombre sea daniel , pero ele apellido no sea ramos , se imrpime el texto en pantalla el apellido es incorecto ,en caso que el nombre no sea daniel , se imprime por pantalla el texto usuario desconocido  */

// let nombre = "rodrigo";
// let apellido = "ramos";
// if (nombre == "daniel" && apellido == "ramos" ) {
//   console.log("nombre y apellido correctos");
// }
// else if (nombre === "daniel") {
//   console.log("apellido incorrecto")
  
// }
// else  {
//   console.log("usuario desconocido");
// }

/**dada una lista con diferentes notas se debe imprimir la mas baja y la mas baja. 
 * 
 * notas = {4.5, 9, 3.2, 1.5, 6.4, 7.2}
 * icps
 * 
 */

// const notas =   [0.1, 9, 3.2, 1.5, 6.4, 0.2];
// let min = notas [0];
// let maximo = notas[0];
// for (let i = 1; i < notas.length; i++) {
//   if (min > notas [i]) {
//     min = notas [i];
//   }
//   else{
//     maximo = notas[i]
//   }

// }
// console.log("minimo: ", min);
// console.log("maximo: ", maximo);

//ejercicio 5 
// const frutas = ["manzana", "pera", "piña", "kiwi", "melocoton", "cereza", "uva", "aguacate"]
// if ("cereza" in frutas) {
//   console.log ("cereza si esta en la listaa")
// }
// else{
//   console.log ("cereza no esta en la listaa")
  
// }

//ejercicio 6 
// x = ["julio", "gonzales", "martin"];
// console.log(x[1]);
// console.log(x[2]);

//ejercicio 7
// let total= 0;
// for (let i = 2; i <= 100; i++){
//   if (i % 2 ==0) {
//     total+= i;
//   }
// }
// console.log("suma total de pares: ", total);

//ejercicio 8 
// let numero = 5;
// let resultado= 0 ;

// for (let i = 0; i <= 10; i++) {
//   resultado = numero * i;
//   console.log("resultado", numero, "x", i, "=", resultado)
//   resultado=0;
// }

//ejercicio 9 
// const frutas = ["manzana", "pera", "piña", "kiwi", "melocoton"];
// for (let i = 0; i <= 4; i++) {
//   console.log("frutas: ", frutas[i]);  
// }
// for (const fruta of frutas) {
//   console.log(fruta)
// }
//ejercicio1 10
// const frutas = ["manzana", "pera", "piña", "kiwi", "melocoton"];
// let i = 0;
// while (i<=4) {
//   console.log("frutas: ", frutas[i]);
//   i ++;
// }
//ejercicio 11
  // let x = "hola";
  // for (let i ; i in x; i++) {
  //   console.log(i);
  // }

/////////////////////////////////////////////ejercicio 12
// for (let i = 0; i <= 8; i++) {
//   if (i < 5) {
//     console.log ("x");
//   }
// }

//ejercicio 13;
// let ctn= 0;
// while (ctn <=5) {
//   console.log("*"*ctn);
//   ctn += 1;
//   while (5< ctn<10) {
//     console.log("*"(10-ctn))
//     ctn+=1;
//   }
// }

//ejercicio 14;
// for (let i = 1; i <= 10; i++) {
//   console.log("tabla de multiplicaar del:", i)
//   for (let j = 0; j <= 10; j++) {
//     console.log("resutado: ", i, "x", j, "=", i*j);
//   }
//ejercicio 15;
// let arboles = ["manzana", "pina", "madroño", "eucalipto", "nagal", "olivo", "almendra"];
// for (const i of arboles) {
//   if (i ==="nagal") {
//     break
//   }
//   console.log(i);
// }
// }
//ejerccioci 16;
// let arboles = ["manzana", "pina", "madroño", "eucalipto", "nogal", "olivo", "almendra"];
// for (const i in arboles ) {
//   if (i=="ficus") {
//     console.log("ficus encontrado");
//     break;
//   }
//   else{
//     console.log("el arbol ficus no esta en la lista");
//   }
// }

//ejercicio 17
// let numeros = [4, 6, 7, 8, 23, 21, 999, 10, 13, 65, 72]
// for (const i of numeros) {
//   if (i % 2!==0) {
//     console.log(i);
//   }
// }

//ejercicio 18
// let cantidad = "hola" ;
// let contador = 0;

// for (const vocal of cantidad) {
//   contador ++ ;
// }

// console.log(contador);
// //ejercicio 19


//ejerciico 20
// let numero = 5;
// let numero2 = 10;
// let numero3 = 15;
// console.log("la suma es: ",(numero + numero2) + numero3)

//ejercicio 21
let nombre =  (prompt("hola"))
let estado = 1;
let deuda = 0;

if (estado == 1 && deuda ==0) {
  console.log("acceso permitido");
  
}
else{
  console.log("acceso denegado");

}

