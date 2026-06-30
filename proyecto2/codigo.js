console.log("probar");

function calcularPrecio(base, impuesto) {if (typeof base !== "number" || typeof impuesto !== "number"){
throw new Error("Los valores deben ser numéricos");

return base + (base * impuesto / 100);
{
const resultado = calcularPrecio(100, 21);
console.log(`Precio final: ${resultado}`);
} catch (error) {
    console.error (error.message);
}
