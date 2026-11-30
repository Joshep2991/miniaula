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
Ôö£ÔöÇÔöÇ .env.example
Ôö£ÔöÇÔöÇ .gitignore
Ôö£ÔöÇÔöÇ docker-compose.yml
Ôö£ÔöÇÔöÇ README.md
Ôö£ÔöÇÔöÇ api/
Ôöé   Ôö£ÔöÇÔöÇ .dockerignore
Ôöé   Ôö£ÔöÇÔöÇ Dockerfile
Ôöé   Ôö£ÔöÇÔöÇ package.json
Ôöé   ÔööÔöÇÔöÇ src/
Ôöé       Ôö£ÔöÇÔöÇ app.js
Ôöé       Ôö£ÔöÇÔöÇ servidor.js
Ôöé       Ôö£ÔöÇÔöÇ config/
Ôöé       Ôö£ÔöÇÔöÇ controladores/
Ôöé       Ôö£ÔöÇÔöÇ esquemas/
Ôöé       Ôö£ÔöÇÔöÇ middlewares/
Ôöé       Ôö£ÔöÇÔöÇ modelos/
Ôöé       Ôö£ÔöÇÔöÇ rutas/
Ôöé       Ôö£ÔöÇÔöÇ semillas/
Ôöé       Ôö£ÔöÇÔöÇ servicios/
Ôöé       ÔööÔöÇÔöÇ utilidades/
ÔööÔöÇÔöÇ web/
    Ôö£ÔöÇÔöÇ .dockerignore
    Ôö£ÔöÇÔöÇ Dockerfile
    Ôö£ÔöÇÔöÇ nginx.conf
    Ôö£ÔöÇÔöÇ package.json
    ÔööÔöÇÔöÇ src/
        Ôö£ÔöÇÔöÇ App.jsx
        Ôö£ÔöÇÔöÇ main.jsx
        Ôö£ÔöÇÔöÇ index.css
        Ôö£ÔöÇÔöÇ componentes/
        Ôö£ÔöÇÔöÇ contextos/
        Ôö£ÔöÇÔöÇ hooks/
        Ôö£ÔöÇÔöÇ paginas/
        Ôö£ÔöÇÔöÇ servicios/
        ÔööÔöÇÔöÇ utilidades/
```

## Instalacion y ejecucion

### Requisitos previos

- Docker con Docker Compose.
- Git para descargar el repositorio.

No es necesario instalar Node.js ni PostgreSQL localmente.

### Configuracion inicial

Desde la carpeta raiz del proyecto, copiar el archivo `.env.example` como `.env`.

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

En Linux:

```bash
cp .env.example .env
```

Configurar una clave JWT y una contraseÃ±a de base de datos en el archivo `.env`.

### Levantar el proyecto

```bash
docker compose up --build -d
docker compose ps
```

Las migraciones se ejecutan automaticamente al iniciar la API.

### Cargar datos de prueba

```bash
docker compose exec api npm run seed
```

El seed crea los usuarios y cursos de prueba sin eliminar los datos existentes.

### Direcciones de acceso

| Servicio | URL |
| :--- | :--- |
| Aplicacion web | http://localhost:8080 |
| API REST | http://localhost:4000/api |
| Swagger UI | http://localhost:4000/api/docs |
| Estado de la API | http://localhost:4000/api/salud |

## Variables de entorno

| Variable | Valor de ejemplo | Descripcion |
| :--- | :--- | :--- |
| PUERTO_API | 4000 | Puerto de la API |
| PUERTO_WEB | 8080 | Puerto del frontend |
| JWT_SECRETO | Clave personalizada | Firma de tokens JWT |
| BD_HOST | db | Host de PostgreSQL |
| BD_PUERTO | 5432 | Puerto de base de datos publicado |
| BD_USUARIO | postgres | Usuario de PostgreSQL |
| BD_PASSWORD | ContraseÃ±a personalizada | ContraseÃ±a de PostgreSQL |
| BD_NOMBRE | miniaula | Nombre de la base de datos |
| VITE_API_URL | http://localhost:4000/api | URL de la API en desarrollo |
| ORIGEN_FRONTEND | http://localhost:8080 | Origen permitido por CORS |

En Docker, el frontend utiliza la ruta relativa `/api` mediante el proxy inverso de Nginx.

El archivo `.env` no debe subirse al repositorio.

## Usuarios de prueba

| Rol | Correo | ContraseÃ±a inicial |
| :--- | :--- | :--- |
| Instructor | instructor1@miniaula.com | 123456 |
| Instructor | instructor2@miniaula.com | 123456 |
| Estudiante | estudiante1@miniaula.com | 123456 |
| Estudiante | estudiante2@miniaula.com | 123456 |
| Estudiante | estudiante3@miniaula.com | 123456 |

La semilla incluye tres cursos publicados, cada uno con cinco lecciones y un cuestionario de opcion multiple.

## Detener la aplicacion

```bash
docker compose down
```

Los datos se conservan en el volumen persistente `datos_postgres`.

## Documentacion de la API

La documentacion interactiva OpenAPI esta disponible mediante Swagger UI:

http://localhost:4000/api/docs

Los endpoints protegidos requieren autenticacion mediante un token JWT de tipo Bearer.

## Video de demostracion

https://www.youtube.com/watch?v=OL1dDukw2Ys 
