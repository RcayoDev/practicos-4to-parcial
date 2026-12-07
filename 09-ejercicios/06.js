
let array = [2, 5, 7, 15, -5, -100, 55];

function cuantosPositivos(arr) {
  let cantidad = 0;

  for (const elemento of arr) {
    if (elemento > 0) {
      cantidad++;
    }
  }

  return cantidad; 
}


console.log(cuantosPositivos(array));         
console.log(cuantosPositivos([-1, -2, 0]));   
console.log(cuantosPositivos([1, 2, 3]));     
