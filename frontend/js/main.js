// Acceso a elementos del DOM
const formProyecto = document.getElementById("form-proyecto");
const nombreProyecto = document.getElementById("nombreProyecto");
const descripcionProyecto = document.getElementById("descripcionProyecto");
const listaProyectos = document.getElementById("lista-proyectos");

// conexión con el microservicio de notificaciones
let socket;

try {
    socket = io("http://localhost:3003");
} catch (error) {
    console.log("No se pudo conectar con el servicio de notificaciones");
}

// Manejo de eventos y comunicación con el servidor
formProyecto.addEventListener("submit", function (event) {

    event.preventDefault();

    // Validación básica
    if (nombreProyecto.value === "" || descripcionProyecto.value === "") {
        alert("Por favor completa todos los campos");
        return;
    }

    const proyecto = {
        nombre: nombreProyecto.value,
        descripcion: descripcionProyecto.value
    };

    // Integración front-end / back-end
    fetch("http://localhost:3000/proyectos", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(proyecto)

    })
    .then(response => response.json())

    .then(data => {

        // Actualización dinámica de la interfaz
        const nuevoProyecto = document.createElement("li");

        nuevoProyecto.textContent =
            data.proyecto.nombre + " - " + data.proyecto.descripcion;

        listaProyectos.appendChild(nuevoProyecto);

        formProyecto.reset();

    })
    .catch(error => {

        console.error("Error:", error);

    });

});

// función para enviar mensajes
function enviarMensaje() {

    const input = document.getElementById("mensajeInput");

    const mensaje = input.value;

    if (mensaje === "") return;

    if (socket) {
        socket.emit("mensaje", mensaje);
    }

    input.value = "";

}

// recibir mensajes en tiempo real
if (socket) {

    socket.on("mensaje", (mensaje) => {

        const lista = document.getElementById("listaMensajes");

        const item = document.createElement("li");

        item.textContent = mensaje;

        lista.appendChild(item);

    });

}