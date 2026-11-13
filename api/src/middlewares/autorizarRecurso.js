import { Curso, Leccion, Pregunta } from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

export const verificarDuenoCurso = async (req, res, next) => {
    try {
        const curso = await Curso.findByPk(req.datosValidados.params.id);
        if (!curso) throw new ErrorAplicacion(404, 'CURSO_NO_ENCONTRADO', 'El curso no existe');
        if (curso.instructorId !== req.usuario.id) throw new ErrorAplicacion(403, 'ACCESO_DENEGADO', 'No puedes modificar un curso de otro instructor');
        req.curso = curso;
        next();
    } catch (error) {
        next(error);
    }
};

export const verificarDuenoLeccion = async (req, res, next) => {
    try {
        const leccion = await Leccion.findByPk(req.datosValidados.params.id);
        if (!leccion) throw new ErrorAplicacion(404, 'LECCION_NO_ENCONTRADA', 'La leccion no existe');
        const curso = await Curso.findByPk(leccion.cursoId);
        if (curso.instructorId !== req.usuario.id) throw new ErrorAplicacion(403, 'ACCESO_DENEGADO', 'No puedes modificar una leccion de otro instructor');
        req.leccion = leccion;
        req.curso = curso;
        next();
    } catch (error) {
        next(error);
    }
};

export const verificarDuenoPregunta = async (req, res, next) => {
    try {
        const pregunta = await Pregunta.findByPk(req.datosValidados.params.id, {
            include: {
                model: Leccion,
                as: 'leccion',
                include: { model: Curso, as: 'curso' }
            }
        });
        if (!pregunta) throw new ErrorAplicacion(404, 'PREGUNTA_NO_ENCONTRADA', 'La pregunta no existe');
        if (pregunta.leccion.curso.instructorId !== req.usuario.id) throw new ErrorAplicacion(403, 'ACCESO_DENEGADO', 'No puedes modificar una pregunta de otro instructor');
        req.pregunta = pregunta;
        next();
    } catch (error) {
        next(error);
    }
};