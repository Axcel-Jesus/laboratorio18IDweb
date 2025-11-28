//Crear la expresión regular para quitar etiquetas HTML <h1>Hola</h1> -> Hola

const regex = /<[^>]*>Hola<\/[^>]*>/g;
function limpiar() {
    const texto = document.getElementBy("texto").value;
    const limpio = texto.replace(regex, "");
    document.getElementById("resultado").textContent = limpio;
}
