import { Router } from 'express';
import * as preguntaControlador from '../controladores/preguntaControlador.js';
import { validarEsquema } from '../middlewares/validarEsquema.js';
import { verificarSesion, requerirRol } from '../middlewares/autenticar.js';
import { verificarDuenoLeccion, verificarDuenoPregunta } from '../middlewares/autorizarRecurso.js';
import { esquemaId } from '../esquemas/cursoEsquemas.js';
import { esquemaPregunta } from '../esquemas/preguntaEsquemas.js';

const enrutador = Router();

const soloInstructor = [verificarSesion, requerirRol('instructor')];

enrutador.post(
    '/lecciones/:id/preguntas',
    ...soloInstructor,
    validarEsquema(esquemaId, 'params'),
    verificarDuenoLeccion,
    validarEsquema(esquemaPregunta),
    preguntaControlador.crearPregunta
);

enrutador.put(
    '/preguntas/:id',
    ...soloInstructor,
    validarEsquema(esquemaId, 'params'),
    verificarDuenoPregunta,
    validarEsquema(esquemaPregunta),
    preguntaControlador.actualizarPregunta
);

enrutador.delete(
    '/preguntas/:id',
    ...soloInstructor,
    validarEsquema(esquemaId, 'params'),
    verificarDuenoPregunta,
    preguntaControlador.eliminarPregunta
);

export default enrutador;