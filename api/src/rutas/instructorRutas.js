import { Router } from 'express';
import * as cursoControlador from '../controladores/cursoControlador.js';
import * as resumenControlador from '../controladores/resumenControlador.js';
import { verificarSesion, requerirRol } from '../middlewares/autenticar.js';
import { verificarDuenoCurso } from '../middlewares/autorizarRecurso.js';
import { validarEsquema } from '../middlewares/validarEsquema.js';
import { esquemaId } from '../esquemas/cursoEsquemas.js';

const enrutador = Router();

enrutador.use(verificarSesion, requerirRol('instructor'));

enrutador.get(
    '/cursos',
    cursoControlador.obtenerCursosInstructor
);

enrutador.get(
    '/cursos/:id/resumen',
    validarEsquema(esquemaId, 'params'),
    verificarDuenoCurso,
    resumenControlador.obtenerResumen
);

export default enrutador;