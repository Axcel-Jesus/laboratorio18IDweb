//Crear la expresión regular para dividir un texto en oraciones "Hola. Cómo estás? Bien!" -> ["Hola", " Cómo estás", " Bien"]
function separarPalabras(){
    const textoCompleto=document.getElementById("texto").value;
    let salida=document.getElementById("lista");
    let lista=textoCompleto.match(/\b\w+\b/g);
    salida.textContent="";
    lista.forEach(palabra => {
        salida.textContent+=palabra+", ";
    });
}