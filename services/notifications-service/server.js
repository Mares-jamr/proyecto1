// Punto cubierto: microservicio de notificaciones en tiempo real

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

/*
Punto cubierto:
manejo de conexiones en tiempo real
*/
io.on("connection", (socket) => {

    console.log("Usuario conectado");

    // recibir mensaje
    socket.on("mensaje", (data) => {

        console.log("Mensaje recibido:", data);

        // enviar mensaje a todos los clientes
        io.emit("mensaje", data);

    });

    socket.on("disconnect", () => {
        console.log("Usuario desconectado");
    });

});

const PORT = 3003;

server.listen(PORT, () => {
    console.log(`notifications-service ejecutándose en puerto ${PORT}`);
});