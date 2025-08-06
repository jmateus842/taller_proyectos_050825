const express = require('express');
const router = express.Router();
const { 
    obtenerProyectos, 
    crearProyecto, 
    obtenerProyectoPorId 
} = require('../controllers/proyectosController');

// Ruta para obtener todos los proyectos
// GET /api/proyectos
router.get('/', obtenerProyectos);

// Ruta para crear un nuevo proyecto
// POST /api/proyectos
router.post('/', crearProyecto);

// Ruta para obtener un proyecto por ID (opcional)
// GET /api/proyectos/:id
router.get('/:id', obtenerProyectoPorId);

module.exports = router; 