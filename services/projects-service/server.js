// Punto : microservicio encargado de la gestión de proyectos

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// simulación de base de datos
let proyectos = [];

/*
Punto :
endpoint para crear proyectos
*/
app.post("/proyectos", (req, res) => {

    const proyecto = req.body;

    proyectos.push(proyecto);

    res.json({
        mensaje: "Proyecto creado",
        proyecto
    });

});

/*
Punto :
endpoint para obtener la lista de proyectos
*/
app.get("/proyectos", (req, res) => {

    res.json(proyectos);

});

// servidor del microservicio
const PORT = 3001;

app.listen(PORT, () => {
    console.log(`projects-service ejecutándose en puerto ${PORT}`);
});
