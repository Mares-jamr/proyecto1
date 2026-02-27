//  Configuración básica del servidor con Node.js y Express
const express = require("express");
const cors = require("cors");

const app = express();

//  Middleware para permitir comunicación front-end / back-end
app.use(cors());

//  Middleware para manejar JSON
app.use(express.json());

// Endpoint de prueba
app.get("/", (req, res) => {
    res.send("Servidor funcionando correctamente");
});

//  Endpoint para crear proyectos (simulación CRUD)
app.post("/proyectos", (req, res) => {
    const proyecto = req.body;

    res.json({
        mensaje: "Proyecto recibido correctamente",
        proyecto: proyecto
    });
});

app.listen(3000, () => {
    console.log("Servidor ejecutándose en el puerto 3000");
});