import { Router } from 'express';
import * as cursoControlador from '../controladores/cursoControlador.js';
import { verificarSesion, requerirRol } from '../middlewares/autenticar.js';
import { verificarDuenoCurso } from '../middlewares/autorizarRecurso.js';
import { validarEsquema } from '../middlewares/validarEsquema.js';
import {
    esquemaId,
    esquemaListado,
    esquemaCrearCurso,
    esquemaActualizarCurso
} from '../esquemas/cursoEsquemas.js';

const enrutador = Router();

enrutador.get('/', validarEsquema(esquemaListado, 'query'), cursoControlador.obtenerCursos);

enrutador.get('/:id', validarEsquema(esquemaId, 'params'), cursoControlador.obtenerCursoPorId);

enrutador.post(
    '/',
    verificarSesion,
    requerirRol('instructor'),
    validarEsquema(esquemaCrearCurso),
    cursoControlador.crearCurso
);

enrutador.put(
    '/:id',
    verificarSesion,
    requerirRol('instructor'),
    validarEsquema(esquemaId, 'params'),
    verificarDuenoCurso,
    validarEsquema(esquemaActualizarCurso),
    cursoControlador.actualizarCurso
);

export default enrutador;