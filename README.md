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

Configurar una clave JWT y una contraseña de base de datos en el archivo `.env`.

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
| BD_PASSWORD | Contraseña personalizada | Contraseña de PostgreSQL |
| BD_NOMBRE | miniaula | Nombre de la base de datos |
| VITE_API_URL | http://localhost:4000/api | URL de la API en desarrollo |
| ORIGEN_FRONTEND | http://localhost:8080 | Origen permitido por CORS |

En Docker, el frontend utiliza la ruta relativa `/api` mediante el proxy inverso de Nginx.

El archivo `.env` no debe subirse al repositorio.

## Usuarios de prueba

| Rol | Correo | Contraseña inicial |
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

AÑADE EL LINK AQI JOSE