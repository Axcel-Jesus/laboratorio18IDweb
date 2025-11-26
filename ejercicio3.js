function cargarUsuarios() {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => {
            data.forEach(usuario => {
                console.log(usuario.name);
            });
        })
        .catch(err => console.error("Error:", err));
}

cargarUsuarios();
