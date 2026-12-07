
let array = [2, 5, 7, 15, -5, -100, 55];

function getMenorMayor(arr) {
  let menor = arr[0];
  let mayor = arr[0];

  for (const numero of arr) {
    menor = menor < numero ? menor : numero;
    mayor = mayor > numero ? mayor : numero;
  }

  return [menor, mayor];
}


console.log(getMenorMayor(array));      
console.log(getMenorMayor([2, 1, 3]));  
console.log(getMenorMayor([9]));        
