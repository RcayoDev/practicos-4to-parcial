
let accion = "actualizar";

switch (accion) {
  case "listar":
    console.log("Acción de listar");
    break;
  case "guardar":
    console.log("Acción de guardar");
    break;
  default:
    console.log("Acción no reconocida");
}

console.log("--- Sin break (fall-through) ---");
let otra = "listar";
switch (otra) {
  case "listar":
    console.log("Acción de listar");
  case "guardar":
    console.log("Acción de guardar");
    break;
}

const dia = 6;
switch (dia) {
  case 6:
  case 7:
    console.log("Fin de semana");
    break;
  default:
    console.log("Día laborable");
}
