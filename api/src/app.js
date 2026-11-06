import express from 'express';
import { manejadorErrores } from './middlewares/manejadorErrores.js';
import authRutas from './rutas/authRutas.js';

const app = express();

app.use(express.json());

app.get('/api/salud', (req, res) => {
    res.json({ estado: 'ok', mensaje: 'API de MiniAula funcionando correctamente' });
});

app.use('/api/auth', authRutas);

app.use(manejadorErrores);

export default app;