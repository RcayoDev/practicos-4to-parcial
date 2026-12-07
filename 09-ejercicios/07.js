
function precioCompleto(precio, impuesto) {
  return precio + precio * impuesto;
}

console.log(precioCompleto(19.9, 0.15)); 
console.log(precioCompleto(100, 0.2));  

console.log(precioCompleto(19.9, 0.15).toFixed(2)); 
