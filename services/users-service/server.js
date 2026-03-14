// Punto : microservicio encargado de la gestión de usuarios

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// simulación de base de datos de usuarios
let usuarios = [];

/*
Punto :
endpoint para crear usuarios
*/
app.post("/usuarios", (req, res) => {

    const usuario = req.body;

    usuarios.push(usuario);

    res.json({
        mensaje: "Usuario creado",
        usuario
    });

});

/*
Punto :
endpoint para obtener lista de usuarios
*/
app.get("/usuarios", (req, res) => {

    res.json(usuarios);

});

const PORT = 3002;

app.listen(PORT, () => {
    console.log(`users-service ejecutándose en puerto ${PORT}`);
});