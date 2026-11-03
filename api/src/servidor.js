import './config/cargarEntorno.js';
import app from './app.js';
import baseDatos from './config/baseDatos.js';
import './modelos/index.js';

const PUERTO = process.env.PUERTO_API || 4000;

try {
  await baseDatos.authenticate();
  await baseDatos.sync();
  app.listen(PUERTO, () => {
    console.log(`Servidor de MiniAula ejecutandose en el puerto ${PUERTO}`);
  });
} catch (error) {
  console.error('No se pudo iniciar el servidor:', error.message);
  process.exit(1);
}