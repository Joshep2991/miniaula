import { Curso, Leccion, Pregunta, Inscripcion } from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

const exigirDueno = (curso, usuarioId, mensaje) => {
    if (curso.instructorId !== usuarioId) {
        throw new ErrorAplicacion(403, 'ACCESO_DENEGADO', mensaje);
    }
};

export const verificarDuenoCurso = async (req, res, next) => {
    try {
        const curso = await Curso.findByPk(req.datosValidados.params.id);

        if (!curso) {
            throw new ErrorAplicacion(404, 'CURSO_NO_ENCONTRADO', 'El curso no existe');
        }

        exigirDueno(curso, req.usuario.id, 'No puedes modificar un curso de otro instructor');

        req.curso = curso;
        next();
    } catch (error) {
        next(error);
    }
};

export const verificarDuenoLeccion = async (req, res, next) => {
    try {
        const leccion = await Leccion.findByPk(req.datosValidados.params.id);

        if (!leccion) {
            throw new ErrorAplicacion(404, 'LECCION_NO_ENCONTRADA', 'La leccion no existe');
        }

        const curso = await Curso.findByPk(leccion.cursoId);

        exigirDueno(curso, req.usuario.id, 'No puedes modificar una leccion de otro instructor');

        req.leccion = leccion;
        req.curso = curso;
        next();
    } catch (error) {
        next(error);
    }
};

export const verificarDuenoPregunta = async (req, res, next) => {
    try {
        const pregunta = await Pregunta.findByPk(req.datosValidados.params.id);

        if (!pregunta) {
            throw new ErrorAplicacion(404, 'PREGUNTA_NO_ENCONTRADA', 'La pregunta no existe');
        }

        const leccion = await Leccion.findByPk(pregunta.leccionId);
        const curso = await Curso.findByPk(leccion.cursoId);

        exigirDueno(curso, req.usuario.id, 'No puedes modificar una pregunta de otro instructor');

        req.pregunta = pregunta;
        req.leccion = leccion;
        req.curso = curso;
        next();
    } catch (error) {
        next(error);
    }
};

export const verificarEstudianteInscrito = async (req, res, next) => {
    try {
        const leccion = await Leccion.findByPk(req.datosValidados.params.id);

        if (!leccion) {
            throw new ErrorAplicacion(404, 'LECCION_NO_ENCONTRADA', 'La leccion no existe');
        }

        const inscripcion = await Inscripcion.findOne({
            where: {
                estudianteId: req.usuario.id,
                cursoId: leccion.cursoId
            }
        });

        if (!inscripcion) {
            throw new ErrorAplicacion(
                403,
                'NO_INSCRITO',
                'Debes estar inscrito en el curso para acceder a sus lecciones'
            );
        }

        req.leccion = leccion;
        req.inscripcion = inscripcion;
        next();
    } catch (error) {
        next(error);
    }
};

export const verificarEstudianteInscritoCurso = async (req, res, next) => {
    try {
        const curso = await Curso.findByPk(req.datosValidados.params.id);

        if (!curso) {
            throw new ErrorAplicacion(404, 'CURSO_NO_ENCONTRADO', 'El curso no existe');
        }

        const inscripcion = await Inscripcion.findOne({
            where: {
                estudianteId: req.usuario.id,
                cursoId: curso.id
            }
        });

        if (!inscripcion) {
            throw new ErrorAplicacion(
                403,
                'NO_INSCRITO',
                'Debes estar inscrito en el curso para consultar tu progreso'
            );
        }

        req.curso = curso;
        req.inscripcion = inscripcion;
        next();
    } catch (error) {
        next(error);
    }
};