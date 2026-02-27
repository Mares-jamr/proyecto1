//  Acceso a elementos del DOM
const formProyecto = document.getElementById("form-proyecto");
const nombreProyecto = document.getElementById("nombreProyecto");
const descripcionProyecto = document.getElementById("descripcionProyecto");
const listaProyectos = document.getElementById("lista-proyectos");

//  Manejo de eventos y comunicación con el servidor
formProyecto.addEventListener("submit", function (event) {
    event.preventDefault();

    //  Validación básica
    if (nombreProyecto.value === "" || descripcionProyecto.value === "") {
        alert("Por favor completa todos los campos");
        return;
    }

    const proyecto = {
        nombre: nombreProyecto.value,
        descripcion: descripcionProyecto.value
    };

    //  Integración front-end / back-end con Fetch API
    fetch("http://localhost:3000/proyectos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(proyecto)
    })
    .then(response => response.json())
    .then(data => {
        //  Actualización dinámica de la interfaz
        const nuevoProyecto = document.createElement("li");
        nuevoProyecto.textContent = data.proyecto.nombre + " - " + data.proyecto.descripcion;
        listaProyectos.appendChild(nuevoProyecto);
        formProyecto.reset();
    })
    .catch(error => {
        console.error("Error:", error);
    });
});