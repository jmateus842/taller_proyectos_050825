const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Proyecto = sequelize.define('Proyecto', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    grupo: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'Nombre del grupo del proyecto'
    },
    titulo: {
        type: DataTypes.STRING(200),
        allowNull: false,
        comment: 'Titulo del proyecto'
    },
    calificacion: {
        type: DataTypes.DECIMAL(3, 1),
        allowNull: true,
        comment: 'Calificacion del proyecto (0.0 a 10.0)',
        validate: {
            min: 0.0,
            max: 10.0
        }
    }
}, {
    tableName: 'proyectos',
    timestamps: true, // Agrega createdAt y updatedAt automaticamente
    comment: 'Tabla de proyectos'
});

module.exports = Proyecto; 