
function crearArray(n) {
  if (n <= 0) {
    return [];
  }

  let arr = [];
  for (let i = 0; i < n; i++) {
    arr[i] = i + 1; 
  }

  return arr;
}


console.log(crearArray(7));   
console.log(crearArray(1));   
console.log(crearArray(0));   
console.log(crearArray(-4));    
