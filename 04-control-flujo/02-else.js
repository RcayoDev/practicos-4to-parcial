// ============================================
// 02 - else y else if
// ============================================
// else      -> se ejecuta cuando la condición del if NO se cumple.
// else if   -> permite agregar condiciones intermedias.
//
// Las condiciones se evalúan de ARRIBA hacia ABAJO.
// Solo se ejecuta el PRIMER bloque cuya condición sea verdadera;
// el resto se ignora.

let edad = 10;

if (edad > 17) {
  console.log("Usuario mayor de edad");
} else if (edad > 13) {
  console.log("Usuario necesita estar acompañado de un adulto");
} else {
  console.log("Usuario no puede ingresar");
}

// ---------- PRUEBA TÚ ----------
// Cambia edad por 28, 17, 13 y 10 y observa qué mensaje sale.
// OJO: con edad = 13 sale "no puede ingresar" porque la condición es
// edad > 13 (13 no es mayor que 13). ¿Cómo lo cambiarías con >= ?
