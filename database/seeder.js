const { sequelize } = require('../server/config/database');
const Proyecto = require('../server/models/Proyecto');

// Datos de ejemplo para poblar la base de datos
const proyectosEjemplo = [
    {
        grupo: 'Grupo A',
        titulo: 'Sistema de Gestion de Inventarios',
        calificacion: 8.5
    },
    {
        grupo: 'Grupo B',
        titulo: 'Aplicacion Web de Reservas',
        calificacion: 9.0
    },
    {
        grupo: 'Grupo C',
        titulo: 'Plataforma de E-learning',
        calificacion: 7.8
    },
    {
        grupo: 'Grupo A',
        titulo: 'App de Delivery de Comida',
        calificacion: 8.2
    },
    {
        grupo: 'Grupo D',
        titulo: 'Sistema de Control de Asistencia',
        calificacion: 6.5
    },
    {
        grupo: 'Grupo B',
        titulo: 'Red Social para Estudiantes',
        calificacion: 9.3
    }
];

// Funcion para ejecutar el seeder
const ejecutarSeeder = async () => {
    try {
        // Sincronizar el modelo con la base de datos
        await sequelize.sync({ force: true });
        console.log('Tabla creada correctamente');

        // Insertar datos de ejemplo
        await Proyecto.bulkCreate(proyectosEjemplo);
        console.log('Datos de ejemplo insertados correctamente');

        console.log('Seeder ejecutado exitosamente');
    } catch (error) {
        console.error('Error ejecutando el seeder:', error);
    } finally {
        await sequelize.close();
    }
};

// Ejecutar el seeder si este archivo se ejecuta directamente
if (require.main === module) {
    ejecutarSeeder();
}

module.exports = { ejecutarSeeder }; 