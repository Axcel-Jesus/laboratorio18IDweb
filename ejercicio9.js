//Crear la expresión regular para encontrar direcciones URL seguras en un texto
function encontrarURLsSeguras() {
    const texto = document.getElementById("texto").value;
    let resultado = document.getElementById("resultado");
    const regex = /https?:\/\/(www.)?[-a-zA-Z0-9@:%._\+~#=]{1,}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/;

    if (regex.test(texto)) {
        resultado.textContent = "Texto contiene URLs seguras";
    } else {
        resultado.textContent = "Texto no contiene URLs seguras";
    }
}