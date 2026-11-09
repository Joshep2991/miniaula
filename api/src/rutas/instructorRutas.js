import { Router } from 'express';
import * as cursoControlador from '../controladores/cursoControlador.js';
import { verificarSesion, requerirRol } from '../middlewares/autenticar.js';

const enrutador = Router();

enrutador.use(verificarSesion, requerirRol('instructor'));

enrutador.get('/cursos', cursoControlador.obtenerCursosInstructor);

export default enrutador;