const Proyecto = require('../models/Proyecto');

// Controlador para obtener todos los proyectos
const obtenerProyectos = async (req, res) => {
    try {
        const proyectos = await Proyecto.findAll({
            order: [['createdAt', 'DESC']] // Ordenar por fecha de creacion, mas recientes primero
        });

        res.json({
            success: true,
            data: proyectos,
            message: 'Proyectos obtenidos correctamente'
        });
    } catch (error) {
        console.error('Error obteniendo proyectos:', error);
        res.status(500).json({
            success: false,
            error: 'Error interno del servidor',
            message: 'No se pudieron obtener los proyectos'
        });
    }
};

// Controlador para crear un nuevo proyecto
const crearProyecto = async (req, res) => {
    try {
        const { grupo, titulo, calificacion } = req.body;

        // Validaciones basicas
        if (!grupo || !titulo) {
            return res.status(400).json({
                success: false,
                error: 'Datos incompletos',
                message: 'El grupo y titulo son obligatorios'
            });
        }

        // Validar que la calificacion este en el rango correcto si se proporciona
        if (calificacion !== undefined && calificacion !== null) {
            const calificacionNum = parseFloat(calificacion);
            if (isNaN(calificacionNum) || calificacionNum < 0 || calificacionNum > 10) {
                return res.status(400).json({
                    success: false,
                    error: 'Calificacion invalida',
                    message: 'La calificacion debe estar entre 0.0 y 10.0'
                });
            }
        }

        // Crear el proyecto
        const nuevoProyecto = await Proyecto.create({
            grupo: grupo.trim(),
            titulo: titulo.trim(),
            calificacion: calificacion ? parseFloat(calificacion) : null
        });

        res.status(201).json({
            success: true,
            data: nuevoProyecto,
            message: 'Proyecto creado correctamente'
        });
    } catch (error) {
        console.error('Error creando proyecto:', error);
        
        // Manejar errores de validacion de Sequelize
        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({
                success: false,
                error: 'Error de validacion',
                message: error.errors[0].message
            });
        }

        res.status(500).json({
            success: false,
            error: 'Error interno del servidor',
            message: 'No se pudo crear el proyecto'
        });
    }
};

// Controlador para obtener un proyecto por ID (opcional, para futuras funcionalidades)
const obtenerProyectoPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const proyecto = await Proyecto.findByPk(id);

        if (!proyecto) {
            return res.status(404).json({
                success: false,
                error: 'Proyecto no encontrado',
                message: 'No existe un proyecto con ese ID'
            });
        }

        res.json({
            success: true,
            data: proyecto,
            message: 'Proyecto obtenido correctamente'
        });
    } catch (error) {
        console.error('Error obteniendo proyecto:', error);
        res.status(500).json({
            success: false,
            error: 'Error interno del servidor',
            message: 'No se pudo obtener el proyecto'
        });
    }
};

module.exports = {
    obtenerProyectos,
    crearProyecto,
    obtenerProyectoPorId
}; 