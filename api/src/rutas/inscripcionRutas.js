import { Router } from 'express';
import * as inscripcionControlador from '../controladores/inscripcionControlador.js';
import { verificarSesion, requerirRol } from '../middlewares/autenticar.js';
import { validarEsquema } from '../middlewares/validarEsquema.js';
import { esquemaId } from '../esquemas/cursoEsquemas.js';

const enrutador = Router();

const soloEstudiante = [verificarSesion, requerirRol('estudiante')];

enrutador.post(
    '/cursos/:id/inscripcion',
    ...soloEstudiante,
    validarEsquema(esquemaId, 'params'),
    inscripcionControlador.inscribirse
);

enrutador.get(
    '/inscripciones/mias',
    ...soloEstudiante,
    inscripcionControlador.obtenerMisCursos
);

export default enrutador;