/*Crear un sistema modular con 2 archivos de operaciones matemáticas, y un archivo principal que las use.
Crear el archivo sumaResta.js que debe contener exportaciones nombradas para sumar y restar 2 números.
Crear el archivo multiplicacionDivision.js que debe contener una exportación por defecto multiplicar y una exportación
nombrada dividir para 2 números.
Si b es 0, debe lanzar un error ("No se puede dividir entre cero");
Crear el archivo app.js que debe importar la exportación por defecto de multiplicacionDivision.js e importar las
exportaciones nombradas de los otros 2 archivos.
Luego debe ejecutar las 4 operaciones y mostrar resultados. Si dividir lanza un error, captúralo en un try/catch y muestra
Error en división: “mensaje”.
Crea un HTML que cargue app.js*/

// app.js
// Colaboré con ChatGPT

import multiplicar, { dividir } from "./ejercicio7multiplicaDivision.js";
import { sumar, restar } from "./ejercicio7sumaResta.js";
function calcular() {
    const a=parseFloat(document.getElementById("a").value);
    const b=parseFloat(document.getElementById("b").value);
    const operacion=document.getElementById("operacion").value;
    let resultado=document.getElementById("resultado");

    try {
        if (operacion === "sumar") {
            resultado.textContent = sumar(a, b);
        } else if (operacion === "restar") {
            resultado.textContent = restar(a, b);
        } else if (operacion === "multiplicar") {
            resultado.textContent = multiplicar(a, b);
        } else if (operacion === "dividir") {
            resultado.textContent = dividir(a, b);
        } else {
            throw new Error("Operación no reconocida");
        }
    } catch (error) {
        resultado.textContent = "Error: " + error.message;
    }
}
window.calcular = calcular;