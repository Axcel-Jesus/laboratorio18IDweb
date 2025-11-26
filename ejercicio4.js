async function cargarUsuarios() {
    try {
        const resp = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await resp.json();

        data.forEach(usuario => {
            console.log(usuario.name);
        });

    } catch (error) {
        console.error("Error:", error);
    }
}

cargarUsuarios();
