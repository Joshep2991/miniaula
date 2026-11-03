import app from './app.js';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env' }); 

const PUERTO = process.env.PUERTO_API || 4000;

app.listen(PUERTO, () => {
    console.log(`Servidor de MiniAula ejecutándose en el puerto ${PUERTO}`);
});