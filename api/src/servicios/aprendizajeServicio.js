import { Op } from 'sequelize';
import { sequelize, Inscripcion, Leccion, Pregunta, Progreso } from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

const formatearProgreso = (progreso) => ({
    completada: progreso?.completada ?? false,
    intentos: progreso?.intentos ?? 0,
    mejorNota: progreso?.mejorNota ?? 0
});

export const verificarLeccionDesbloqueada = async (leccion, inscripcionId, transaccion) => {
    const anteriores = await Leccion.findAll({
        where: {
            cursoId: leccion.cursoId,
            orden: { [Op.lt]: leccion.orden }
        },
        attributes: ['id'],
        transaction: transaccion
    });

    if (anteriores.length === 0) return;

    const completadas = await Progreso.count({
        where: {
            inscripcionId,
            leccionId: anteriores.map(anterior => anterior.id),
            completada: true
        },
        transaction: transaccion
    });

    if (completadas !== anteriores.length) {
        throw new ErrorAplicacion(
            403,
            'LECCION_BLOQUEADA',
            'Debes completar las lecciones anteriores para continuar'
        );
    }
};

export const actualizarCursoCompletado = async (inscripcion, transaccion) => {
    const lecciones = await Leccion.findAll({
        where: { cursoId: inscripcion.cursoId },
        attributes: ['id'],
        transaction: transaccion
    });

    const idsLecciones = lecciones.map(leccion => leccion.id);

    const completadas = idsLecciones.length > 0
        ? await Progreso.count({
            where: {
                inscripcionId: inscripcion.id,
                leccionId: idsLecciones,
                completada: true
            },
            transaction: transaccion
        })
        : 0;

    const cursoCompletado = idsLecciones.length > 0
        && completadas === idsLecciones.length;

    if (inscripcion.completado !== cursoCompletado) {
        await inscripcion.update(
            { completado: cursoCompletado },
            { transaction: transaccion }
        );
    }

    return cursoCompletado;
};

export const obtenerLeccionEstudiante = async (leccion, inscripcion) => {
    await verificarLeccionDesbloqueada(leccion, inscripcion.id);

    const progreso = await Progreso.findOne({
        where: {
            inscripcionId: inscripcion.id,
            leccionId: leccion.id
        }
    });

    const preguntas = leccion.tipo === 'cuestionario'
        ? await Pregunta.findAll({
            where: { leccionId: leccion.id },
            attributes: ['id', 'enunciado', 'opciones'],
            order: [['id', 'ASC']]
        })
        : [];

    return {
        leccion: {
            id: leccion.id,
            cursoId: leccion.cursoId,
            titulo: leccion.titulo,
            tipo: leccion.tipo,
            contenido: leccion.contenido,
            videoUrl: leccion.videoUrl,
            orden: leccion.orden,
            notaMinima: leccion.notaMinima,
            preguntas
        },
        progreso: formatearProgreso(progreso)
    };
};

export const completarLeccion = async (leccion, inscripcion) => {
    return sequelize.transaction(async (transaccion) => {
        const inscripcionActual = await Inscripcion.findByPk(inscripcion.id, {
            transaction: transaccion,
            lock: transaccion.LOCK.UPDATE
        });

        if (!inscripcionActual) {
            throw new ErrorAplicacion(
                403,
                'NO_INSCRITO',
                'La inscripcion ya no existe'
            );
        }

        await verificarLeccionDesbloqueada(
            leccion,
            inscripcionActual.id,
            transaccion
        );

        if (leccion.tipo !== 'contenido') {
            throw new ErrorAplicacion(
                422,
                'CUESTIONARIO_REQUIERE_APROBACION',
                'Debes aprobar el cuestionario para completar esta leccion'
            );
        }

        const [progreso] = await Progreso.findOrCreate({
            where: {
                inscripcionId: inscripcionActual.id,
                leccionId: leccion.id
            },
            defaults: {
                completada: true,
                actualizadoEn: new Date()
            },
            transaction: transaccion
        });

        if (!progreso.completada) {
            await progreso.update(
                {
                    completada: true,
                    actualizadoEn: new Date()
                },
                { transaction: transaccion }
            );
        }

        const cursoCompletado = await actualizarCursoCompletado(
            inscripcionActual,
            transaccion
        );

        return {
            mensaje: 'Leccion completada con exito',
            progreso: formatearProgreso(progreso),
            cursoCompletado
        };
    });
};