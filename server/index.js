const express = require('express');
const cors = require('cors');
const path = require('path');
const { testConnection } = require('./config/database');

// Importar rutas
const proyectosRoutes = require('./routes/proyectos');

// Crear aplicacion Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Permitir peticiones desde el cliente
app.use(express.json()); // Parsear JSON en las peticiones
app.use(express.urlencoded({ extended: true })); // Parsear datos de formularios

// Servir archivos estaticos desde la carpeta client/public
app.use(express.static(path.join(__dirname, '../client/public')));

// Servir archivos HTML desde la carpeta client/views
app.use(express.static(path.join(__dirname, '../client/views')));

// Rutas de la API
app.use('/api/proyectos', proyectosRoutes);

// Ruta principal - servir la pagina de inicio
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/views/index.html'));
});

// Ruta para la pagina de crear proyecto
app.get('/crear', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/views/crear.html'));
});

// Ruta para la pagina de listar proyectos
app.get('/proyectos', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/views/proyectos.html'));
});

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Ruta no encontrada',
        message: 'La ruta que buscas no existe'
    });
});

// Manejo de errores generales
app.use((error, req, res, next) => {
    console.error('Error en el servidor:', error);
    res.status(500).json({ 
        error: 'Error interno del servidor',
        message: 'Algo salio mal en el servidor'
    });
});

// Iniciar el servidor
const iniciarServidor = async () => {
    try {
        // Probar conexion a la base de datos
        await testConnection();
        
        // Iniciar el servidor
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
            console.log('Rutas disponibles:');
            console.log(`- Pagina principal: http://localhost:${PORT}/`);
            console.log(`- Crear proyecto: http://localhost:${PORT}/crear`);
            console.log(`- Listar proyectos: http://localhost:${PORT}/proyectos`);
            console.log(`- API proyectos: http://localhost:${PORT}/api/proyectos`);
        });
    } catch (error) {
        console.error('Error iniciando el servidor:', error);
        process.exit(1);
    }
};

// Ejecutar si este archivo se ejecuta directamente
if (require.main === module) {
    iniciarServidor();
}

module.exports = app; 