import './config/cargarEntorno.js';
import app from './app.js';
import baseDatos from './config/baseDatos.js';
import './modelos/index.js';
import { ejecutarMigraciones } from './migraciones/migrar.js';

const PUERTO = process.env.PUERTO_API || 4000;

try {
    await baseDatos.authenticate();
    await ejecutarMigraciones();

    app.listen(PUERTO, () => {
        console.log(`Servidor de MiniAula ejecutandose en el puerto ${PUERTO}`);
    });
} catch (error) {
    const causa = error.message || error.original?.code || error.name;
    console.error(`No se pudo iniciar el servidor: ${causa}`);

    if (error.name === 'SequelizeConnectionRefusedError') {
        console.error('La base de datos no responde. Abre Docker Desktop y ejecuta: docker compose up -d db');
    }

    process.exit(1);
}