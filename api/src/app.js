import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { manejadorErrores } from './middlewares/manejadorErrores.js';
import { ErrorAplicacion } from './utilidades/ErrorAplicacion.js';
import {
    documentacionSwagger,
    opcionesSwagger
} from './config/swagger.js';
import authRutas from './rutas/authRutas.js';
import usuarioRutas from './rutas/usuarioRutas.js';
import cursoRutas from './rutas/cursoRutas.js';
import instructorRutas from './rutas/instructorRutas.js';
import leccionRutas from './rutas/leccionRutas.js';
import preguntaRutas from './rutas/preguntaRutas.js';
import inscripcionRutas from './rutas/inscripcionRutas.js';
import progresoRutas from './rutas/progresoRutas.js';

const app = express();

app.use(helmet());
app.use(cors({
    origin: process.env.ORIGEN_FRONTEND || 'http://localhost:8080'
}));
app.use(morgan('dev'));
app.use(express.json());

app.get('/api/salud', (req, res) => {
    res.status(200).json({
        estado: 'ok',
        mensaje: 'API de MiniAula funcionando correctamente'
    });
});

app.get('/api/docs.json', (req, res) => {
    res.status(200).json(documentacionSwagger);
});

app.use(
    '/api/docs',
    swaggerUi.serve,
    swaggerUi.setup(
        documentacionSwagger,
        opcionesSwagger
    )
);

app.use('/api/auth', authRutas);
app.use('/api/users', usuarioRutas);
app.use('/api/cursos', cursoRutas);
app.use('/api/instructor', instructorRutas);
app.use('/api', leccionRutas);
app.use('/api', preguntaRutas);
app.use('/api', inscripcionRutas);
app.use('/api', progresoRutas);

app.use((req, res, next) => {
    next(new ErrorAplicacion(
        404,
        'RUTA_NO_ENCONTRADA',
        'La ruta solicitada no existe'
    ));
});

app.use(manejadorErrores);

export default app;