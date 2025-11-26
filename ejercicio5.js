document.getElementById("btn").addEventListener("click", () => {
    fetch("https://jsonplaceholder.typicode.com/users/2")
        .then(response => response.json())
        .then(data => {
            document.getElementById("nombre").textContent = "Nombre: " + data.name;
            document.getElementById("email").textContent = "Email: " + data.email;
            document.getElementById("ciudad").textContent = "Ciudad: " + data.address.city;
        })
        .catch(err => console.error("Error:", err));
});
