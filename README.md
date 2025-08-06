# Sistema de Gestión de Proyectos

Aplicación web para gestionar proyectos de estudiantes con calificaciones.

## Características

- Crear nuevos proyectos
- Ver lista de todos los proyectos
- Calificar proyectos (0.0 - 10.0)
- Estadísticas en tiempo real
- Interfaz responsive con Bootstrap

## Tecnologías

- **Backend:** Node.js, Express
- **Base de datos:** MySQL con Sequelize
- **Frontend:** HTML, CSS, JavaScript, Bootstrap
- **Puerto:** 3000

## Instalación

1. Clonar el repositorio
2. Instalar dependencias: `npm install`
3. Configurar base de datos MySQL
4. Ejecutar scripts de inicialización:
   - `npm run init-db`
   - `npm run seeder`
5. Iniciar servidor: `npm start`

## Estructura del Proyecto

```
├── server/          # Backend con Express
├── client/          # Frontend HTML/CSS/JS
├── database/        # Scripts de base de datos
└── package.json     # Dependencias y scripts
```

## Uso

1. Abrir navegador en `http://localhost:3000`
2. Usar la navegación para crear o ver proyectos
3. Los datos se guardan automáticamente en MySQL

## Base de Datos

Tabla `proyectos` con campos:
- id (auto-increment)
- grupo (texto)
- titulo (texto)
- calificacion (decimal 0.0-10.0)
- createdAt, updatedAt (timestamps)

## Scripts Disponibles

- `npm start` - Iniciar servidor
- `npm run dev` - Modo desarrollo con nodemon
- `npm run init-db` - Crear base de datos y tabla
- `npm run seeder` - Insertar datos de ejemplo 