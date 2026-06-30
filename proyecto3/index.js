console.log("probando node");
import fs from "fs";
import axios from "axios";
fs.readFile("carta.txt","utf8",(err,dato) =>console.log(`los dato del archivo son $(dato)`));
console.log("fin");
function crearlogger(app){
return function(mensaje){
    console.log(`aplicacion:${app} - mensaje:${mensaje}`)
}
}//cierra crearlogger
 const logger=crearlogger("word");
 logger("word no esta instalado");
 
 const datos=[
    {nombre:"ana" , activo:true},
    {nombre:"luis" , activo:true},
    {nombre:"marta" , activo:false},
    {nombre:"laura" , activo:false},
    {nombre:"david", activo:true}
    
 ];

 const activos=datos.filter(u=>u.activo).map(u=>u.nombre);//declarativa / funcional en lugar de imperativa
 console.log(activos);
 

 fs.readFile("datos.json" , "utf8" ,(err,data)=>{
    const data_json=JSON.parse(data);
    const caras=data_json.filter(x=>x.precio>50).map(x=>console.log(x.ciudad));
 });

 fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(json => console.log(json))

console.log("--------------------")    

 axios.get(`https://jsonplaceholder.typicode.com/posts`)     
 .then(response => console.log(response));