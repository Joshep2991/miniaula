# MiniAula

MiniAula es una plataforma web de gestion de aprendizaje (Mini LMS) desarrollada como proyecto final de Ingenieria Web 2. Permite a instructores crear, estructurar y publicar cursos con lecciones de contenido y cuestionarios de opcion multiple, mientras los estudiantes exploran el catalogo, se inscriben y avanzan de forma secuencial con seguimiento de progreso y calificaciones.

## Objetivos

- Implementar una aplicacion full-stack en arquitectura de tres capas completamente contenerizada con Docker.
- Aplicar autenticacion JWT, control de acceso por rol (estudiante e instructor) y verificacion de propiedad de recursos.
- Garantizar reglas de negocio en el servidor: avance secuencial bloqueado por leccion, calificacion de cuestionarios en backend sin exponer respuestas correctas, limite de 3 intentos y analiticas de estancamiento para instructores.
- Proveer documentacion interactiva de la API con OpenAPI 3.0.3 (Swagger UI) y una interfaz responsiva desde 375 px.

## Funcionalidades por rol

### Estudiante
- Registro, inicio de sesion y edicion de perfil.
- Exploracion del catalogo de cursos publicados con busqueda por titulo, filtro por categoria y paginacion.
- Vista publica de detalle y temario del curso e inscripcion con control de duplicados.
- Panel **Mis cursos** con barra de progreso, porcentaje de avance y acceso directo al aula virtual.
- **Aula virtual** con avance secuencial (las lecciones futuras permanecen bloqueadas hasta completar la anterior), lectura de contenido, enlace a video y marcado de lecciones completadas.
- Rendicion de cuestionarios de opcion multiple con calificacion en servidor, limite de 3 intentos, conservacion de mejor nota y desbloqueo automatico al aprobar.

### Instructor
- Creacion, edicion, publicacion, archivado y eliminacion controlada de cursos (no permite publicar sin lecciones ni eliminar cursos con estudiantes inscritos).
- Gestion del temario: creacion, edicion, eliminacion y reordenamiento de lecciones de contenido y cuestionarios.
- Editor de preguntas de opcion multiple con configuracion de nota minima de aprobacion.
- **Panel de estadisticas del curso**: total de inscritos, progreso promedio, nota promedio de cuestionarios, cantidad de estudiantes que completaron el curso, grafico de barras por leccion y deteccion automatica de la leccion con mayor caida (estancamiento).

## Tecnologias utilizadas

| Capa | Tecnologias |
| :--- | :--- |
| Base de datos | PostgreSQL 16 (Docker con volumen persistente), Sequelize ORM |
| Backend (API REST) | Node.js 22 (ES Modules), Express 5, Zod, bcrypt, JSON Web Token, Helmet, CORS, Express Rate Limit, Morgan, Swagger UI Express |
| Frontend (SPA) | React 19, Vite 8, React Router DOM 7, Axios, Tailwind CSS 3 |
| Infraestructura | Docker, Docker Compose, Nginx (proxy reverso y servidor SPA) |

## Arquitectura de tres capas

1. **Capa de Presentacion (Web / Nginx):** Aplicacion SPA en React compilada con Vite y servida por Nginx en el puerto `8080`. Nginx gestiona el fallback de React Router (`try_files`) y redirige las peticiones `/api/` al contenedor `api:4000` conservando el prefijo `/api`.
2. **Capa de Logica de Negocio (API):** Servidor Express organizado en capas estrictas: `rutas -> middlewares (autenticacion, rol, propiedad, validacion Zod) -> controladores -> servicios -> modelos Sequelize`, con formato unico de errores `{ error: { code, message, details } }`.
3. **Capa de Datos (PostgreSQL):** Base de datos relacional PostgreSQL 16 con 6 entidades (`Usuario`, `Curso`, `Leccion`, `Pregunta`, `Inscripcion`, `Progreso`) persistidas en el volumen Docker `datos_postgres`.

## Estructura del proyecto

```text
miniaula/
├── .env.example
├── .gitignore
├── docker-compose.yml
├── README.md
├── api/
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── servidor.js
│       ├── config/
│       ├── controladores/
│       ├── esquemas/
│       ├── middlewares/
│       ├── modelos/
│       ├── rutas/
│       ├── semillas/
│       ├── servicios/
│       └── utilidades/
└── web/
    ├── .dockerignore
    ├── Dockerfile
    ├── nginx.conf
    ├── package.json
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── componentes/
        ├── contextos/
        ├── hooks/
        ├── paginas/
        ├── servicios/
        └── utilidades/