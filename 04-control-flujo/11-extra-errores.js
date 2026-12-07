function sumar(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    return "Error: ambos valores deben ser números";
  }
  if (Number.isNaN(a) || Number.isNaN(b)) {
    return "Error: valor NaN";
  }
  return a + b;
}
console.log(sumar(2, 3));    
console.log(sumar(2, "3"));  

function saludar(nombre) {
  if (!nombre) return "Falta el nombre";
  return "Hola, " + nombre;
}
console.log(saludar());  
console.log(saludar("Ana")); 

try {
  JSON.parse("{ esto no es JSON }"); 
} catch (error) {
  console.log("Ocurrió un error:", error.name, "-", error.message);
} finally {
  console.log("finally: se ejecuta SIEMPRE");
}

function dividir(a, b) {
  if (b === 0) {
    throw new Error("No se puede dividir entre cero");
  }
  return a / b;
}

try {
  console.log(dividir(10, 2)); 
  console.log(dividir(10, 0)); 
  console.log("esta línea no se ejecuta");
} catch (e) {
  console.log("Capturado:", e.message);
}


try {
  null.propiedad;  
} catch (error) {
  if (error instanceof TypeError) {
    console.log("Es un TypeError:", error.message);
  } else {
    throw error; 
  }
}

["a", "b", "c"].forEach((letra, indice) => {
  console.log(indice, letra);
});
