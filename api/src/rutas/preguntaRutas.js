import { Router } from 'express';
import * as preguntaControlador from '../controladores/preguntaControlador.js';
import { validarEsquema } from '../middlewares/validarEsquema.js';
import { verificarSesion, requerirRol } from '../middlewares/autenticar.js';
import { verificarDuenoLeccion, verificarDuenoPregunta } from '../middlewares/autorizarRecurso.js';
import { esquemaId, esquemaPregunta } from '../esquemas/preguntaEsquemas.js';

const enrutador = Router();

enrutador.use(verificarSesion, requerirRol('instructor'));

enrutador.post(
    '/lecciones/:id/preguntas',
    validarEsquema(esquemaId, 'params'),
    verificarDuenoLeccion,
    validarEsquema(esquemaPregunta),
    preguntaControlador.crearPregunta
);

enrutador.put(
    '/preguntas/:id',
    validarEsquema(esquemaId, 'params'),
    verificarDuenoPregunta,
    validarEsquema(esquemaPregunta),
    preguntaControlador.actualizarPregunta
);

enrutador.delete(
    '/preguntas/:id',
    validarEsquema(esquemaId, 'params'),
    verificarDuenoPregunta,
    preguntaControlador.eliminarPregunta
);

export default enrutador;