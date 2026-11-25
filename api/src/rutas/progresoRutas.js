import { Router } from 'express';
import * as progresoControlador from '../controladores/progresoControlador.js';
import { verificarSesion, requerirRol } from '../middlewares/autenticar.js';
import {
    verificarEstudianteInscrito,
    verificarEstudianteInscritoCurso
} from '../middlewares/autorizarRecurso.js';
import { validarEsquema } from '../middlewares/validarEsquema.js';
import { esquemaId } from '../esquemas/cursoEsquemas.js';
import { esquemaEnviarIntento } from '../esquemas/progresoEsquemas.js';

const enrutador = Router();
const soloEstudiante = [verificarSesion, requerirRol('estudiante')];

enrutador.post(
    '/lecciones/:id/intentos',
    ...soloEstudiante,
    validarEsquema(esquemaId, 'params'),
    verificarEstudianteInscrito,
    validarEsquema(esquemaEnviarIntento),
    progresoControlador.enviarIntento
);

enrutador.get(
    '/cursos/:id/progreso',
    ...soloEstudiante,
    validarEsquema(esquemaId, 'params'),
    verificarEstudianteInscritoCurso,
    progresoControlador.obtenerProgreso
);

export default enrutador;