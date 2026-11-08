import { Router } from 'express';
import * as cursoControlador from '../controladores/cursoControlador.js';

const enrutador = Router();

enrutador.get('/', cursoControlador.obtenerCursos);
enrutador.get('/:id', cursoControlador.obtenerCursoPorId);

export default enrutador;