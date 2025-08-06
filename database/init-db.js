const { Sequelize } = require('sequelize');

// Primero conectamos sin especificar la base de datos
const sequelizeInicial = new Sequelize('mysql', 'root', '211214', {
    host: 'localhost',
    port: 3306,
    dialect: 'mysql',
    logging: false
});

// Funcion para inicializar la base de datos
const inicializarBaseDatos = async () => {
    try {
        // Probar la conexion inicial
        await sequelizeInicial.authenticate();
        console.log('Conexion a MySQL establecida correctamente.');

        // Crear la base de datos si no existe
        await sequelizeInicial.query('CREATE DATABASE IF NOT EXISTS proyectos_db;');
        console.log('Base de datos proyectos_db creada/verificada.');

        // Cerrar la conexion inicial
        await sequelizeInicial.close();

        // Ahora conectamos a la base de datos especifica
        const { sequelize } = require('../server/config/database');
        const Proyecto = require('../server/models/Proyecto');

        // Sincronizar el modelo (crear la tabla)
        await sequelize.sync({ force: true });
        console.log('Tabla proyectos creada correctamente.');

        console.log('Base de datos inicializada exitosamente!');
        await sequelize.close();
    } catch (error) {
        console.error('Error inicializando la base de datos:', error);
    }
};

// Ejecutar si este archivo se ejecuta directamente
if (require.main === module) {
    inicializarBaseDatos();
}

module.exports = { inicializarBaseDatos }; 