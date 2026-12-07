function saludar () {
    console.log("Hola, ¿cómo estás?");
}
saludar();
function suma () {
    return 1+2;
}
console.log(suma());
let resultado = suma();
console.log(resultado);
// argumentos //
let a= 2;
function sumar2 (a) {
    return 2+2;

}
console.log(sumar2(a));

function sumita (b){
    return b + 2;
}
console.log(sumita(5));

function sumas (c,d){
    return c + d;
}
console.log(sumas(3,4));
console.log(typeof sumas(3,4));

function sumando (e, f){
    console.log (arguments);
    return  e + f;
}
resultado = sumando(5,6, 1, 2, 3);
console.log(resultado); 
    
    let total = 0;
    function sumar (x, y){
    let aux = x + y;
    total =  aux;
    console.log(total);
    }
    sumar (5, 6);
    function restar (x, y)
    {
    let aux = x - y;
    total = aux;
    console.log(total);
    }
    restar (10, 3);