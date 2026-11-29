import { sequelize, Curso, Leccion, Pregunta, Inscripcion } from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

export const crearPregunta = (leccion, datos) => {
    if (leccion.tipo !== 'cuestionario') {
        throw new ErrorAplicacion(
            422,
            'LECCION_NO_ES_CUESTIONARIO',
            'Solo se pueden agregar preguntas a una leccion de tipo cuestionario'
        );
    }

    return Pregunta.create({ ...datos, leccionId: leccion.id });
};

export const actualizarPregunta = (pregunta, datos) => pregunta.update(datos);

export const eliminarPregunta = async (pregunta) => {
    return sequelize.transaction(async (transaccion) => {
        const leccion = await Leccion.findByPk(pregunta.leccionId, {
            transaction: transaccion
        });

        if (!leccion) {
            throw new ErrorAplicacion(
                404,
                'LECCION_NO_ENCONTRADA',
                'La leccion no existe'
            );
        }

        const curso = await Curso.findByPk(leccion.cursoId, {
            transaction: transaccion,
            lock: transaccion.LOCK.UPDATE
        });

        const totalPreguntas = await Pregunta.count({
            where: { leccionId: leccion.id },
            transaction: transaccion
        });

        const totalInscritos = await Inscripcion.count({
            where: { cursoId: curso.id },
            transaction: transaccion
        });

        if (totalPreguntas <= 1 && (curso.estado === 'publicado' || totalInscritos > 0)) {
            throw new ErrorAplicacion(
                422,
                'CUESTIONARIO_SIN_PREGUNTAS',
                'El cuestionario debe conservar al menos una pregunta'
            );
        }

        await pregunta.destroy({ transaction: transaccion });
    });
};