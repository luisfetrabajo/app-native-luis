//import { sumar } from "./utils";

let dato=1;


if(true){
    var x=10;
    var y=20;
    dato=2;
}
console.log(x);
console.log(y);
console.log(dato);
const ciudad={"destino":"sevilla"}
ciudad.destino="madrid";

function contador(){
valor=0;
setInterval(()=>{valor++;console.log(valor)},1000);
}//cierra contador

const cliente={
    nombre:"juan",
    ciudad:"madrid",
    facturacion:1000
};
cliente.ciudad="toledo";
console.log(`el cliente esta en ${cliente.ciudad} todo el dia`);

//console.log(sumar(5,6));

function crearContador(){
    let contador=0;
    return function(){
        contador++;
        return contador;
    };

}//cierra crearcontador

const incrementar=crearContador();
console.log(incrementar());
console.log(incrementar());

const venta=[50,2,65.24,40.95];
const total=venta.map(v=>v*1.21);//funcion  de orden superior
console.log(total);

const pares=[6,7,5,2,4,8,15,65].filter(n=>n%2===0);
console.log(pares);

const reducir=[10,20,30].reduce((x,y)=>x+y,0);
console.log(reducir);

const listado=[30,60]