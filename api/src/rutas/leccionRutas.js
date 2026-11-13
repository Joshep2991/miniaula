import { Router } from 'express';
import * as leccionControlador from '../controladores/leccionControlador.js';
import { verificarSesion, requerirRol } from '../middlewares/autenticar.js';
import { verificarDuenoCurso, verificarDuenoLeccion } from '../middlewares/autorizarRecurso.js';
import { validarEsquema } from '../middlewares/validarEsquema.js';
import { esquemaId } from '../esquemas/cursoEsquemas.js';
import {
    esquemaCrearLeccion,
    esquemaActualizarLeccion,
    esquemaReordenar
} from '../esquemas/leccionEsquemas.js';

const enrutador = Router();

const soloInstructor = [verificarSesion, requerirRol('instructor')];

enrutador.get(
    '/cursos/:id/lecciones',
    ...soloInstructor,
    validarEsquema(esquemaId, 'params'),
    verificarDuenoCurso,
    leccionControlador.obtenerLecciones
);

enrutador.post(
    '/cursos/:id/lecciones',
    ...soloInstructor,
    validarEsquema(esquemaId, 'params'),
    verificarDuenoCurso,
    validarEsquema(esquemaCrearLeccion),
    leccionControlador.crearLeccion
);

enrutador.patch(
    '/cursos/:id/lecciones/orden',
    ...soloInstructor,
    validarEsquema(esquemaId, 'params'),
    verificarDuenoCurso,
    validarEsquema(esquemaReordenar),
    leccionControlador.reordenarLecciones
);

enrutador.put(
    '/lecciones/:id',
    ...soloInstructor,
    validarEsquema(esquemaId, 'params'),
    verificarDuenoLeccion,
    validarEsquema(esquemaActualizarLeccion),
    leccionControlador.actualizarLeccion
);

enrutador.delete(
    '/lecciones/:id',
    ...soloInstructor,
    validarEsquema(esquemaId, 'params'),
    verificarDuenoLeccion,
    leccionControlador.eliminarLeccion
);

export default enrutador;