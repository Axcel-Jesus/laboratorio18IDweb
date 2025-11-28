//Actualizar el DOM usando datos obtenidos por AJAX: crear un botón en HTML que diga: "Cargar usuario", cuando el usuario haga click en el botón obtener los datos del usuario 2, mostrar en el HTML nombre, email, ciudad (address.city). Usar fetch con async/await
document.getElementById("btn").addEventListener("click", cargarUsuario);

async function cargarUsuario() {
    try {
        const resp = await fetch("https://jsonplaceholder.typicode.com/users/2");
        const data = await resp.json();

        document.getElementById("nombre").textContent = "Nombre: " + data.name;
        document.getElementById("email").textContent = "Email: " + data.email;
        document.getElementById("ciudad").textContent = "Ciudad: " + data.address.city;

    } catch (error) {
        console.error("Error:", error);
    }
}
