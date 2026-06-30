//import {sumar ,multiplicar, dividir } from


numeros=[30,31,32,33,34,35,36,37,38,39];
const entre=numeros.filter(n=>n30 && n<60);
const total=entre.reduce((a,b)=>a+b,0);
const promedio=total/entre.lenght
console.log(numeros);
console.log(entre);
console.log(total);
console.log(promedio);

console.log(multiplicar(2,3));

//numeros.map(x=>console.log(x));
numeros.foreach(x=>console.log(x));

fetch("https://jsonplaceholder.typicode.com/posts")
.then(response=>response.json())
.then(json=>json.foreach(x=>console.log(x.title)))
.catch(error=>console.log(error))