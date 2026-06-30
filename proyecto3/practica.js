console.log("ejercicio practico");

import fs from "fs";

/* fs.readFile("customers.json" , "utf8" , (err , data)=>{
    const data_json=JSON.parse(data);
    const caras=data_json.filter(x=>x.id>20 && x.id >30).map(x=>console.log(x.email))
}); */

fs.readFile("customers.json" , "utf8" , (err , data)=>{
    const data_json=JSON.parse(data);
    const caras=data_json.filter(x=>x.country==="Spain").map(x=>console.log(x.email))
});

