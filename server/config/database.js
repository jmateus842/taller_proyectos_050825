const { Sequelize } = require('sequelize');

// Configuracion de la base de datos
const sequelize = new Sequelize('proyectos_db', 'root', '211214', {
    host: 'localhost',
    port: 3306,
    dialect: 'mysql',
    logging: false, // Desactivar logs de SQL en consola
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

// Funcion para probar la conexion
const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexion a la base de datos establecida correctamente.');
    } catch (error) {
        console.error('No se pudo conectar a la base de datos:', error);
    }
};

module.exports = { sequelize, testConnection }; 