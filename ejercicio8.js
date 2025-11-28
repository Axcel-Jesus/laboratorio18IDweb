//Crear la expresión regular para validar una contraseña fuerte Regla: mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1 número
function validarContraseña() {
    const contraseña = document.getElementById("contraseña").value;
    let resultado = document.getElementById("resultado");

    if (contraseña.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$/)) {
        resultado.textContent = "Contraseña válida";
    } else {
        resultado.textContent = "Contraseña no válida";
    }
}