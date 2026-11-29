import { Op } from 'sequelize';
import {
    sequelize,
    Curso,
    Inscripcion,
    Leccion,
    Pregunta,
    Progreso
} from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';
import { actualizarCursoCompletado } from './aprendizajeServicio.js';

const CAMPOS_EDITABLES = {
    contenido: ['titulo', 'contenido', 'videoUrl'],
    cuestionario: ['titulo', 'notaMinima']
};

const seleccionarCampos = (datos, campos) => Object.fromEntries(
    campos
        .filter(campo => datos[campo] !== undefined)
        .map(campo => [campo, datos[campo]])
);

export const obtenerLeccionesDeCurso = (cursoId) => Leccion.findAll({
    where: { cursoId },
    include: [{ model: Pregunta, as: 'preguntas' }],
    order: [
        ['orden', 'ASC'],
        [{ model: Pregunta, as: 'preguntas' }, 'id', 'ASC']
    ]
});

export const crearLeccion = async (cursoId, datos) => {
    return sequelize.transaction(async (transaccion) => {
        const curso = await Curso.findByPk(cursoId, {
            transaction: transaccion,
            lock: transaccion.LOCK.UPDATE
        });

        if (!curso) {
            throw new ErrorAplicacion(
                404,
                'CURSO_NO_ENCONTRADO',
                'El curso no existe'
            );
        }

        if (curso.estado === 'publicado' && datos.tipo === 'cuestionario') {
            throw new ErrorAplicacion(
                422,
                'CURSO_PUBLICADO',
                'Archiva el curso antes de agregar un cuestionario nuevo'
            );
        }

        const ultimoOrden = Number(await Leccion.max('orden', {
            where: { cursoId },
            transaction: transaccion
        })) || 0;

        const leccion = await Leccion.create({
            ...datos,
            cursoId,
            orden: ultimoOrden + 1
        }, {
            transaction: transaccion
        });

        await Inscripcion.update(
            { completado: false },
            {
                where: { cursoId },
                transaction: transaccion
            }
        );

        return leccion;
    });
};

export const actualizarLeccion = async (leccion, datos) => {
    const cambios = seleccionarCampos(
        datos,
        CAMPOS_EDITABLES[leccion.tipo]
    );

    if (Object.keys(cambios).length === 0) {
        throw new ErrorAplicacion(
            422,
            'SIN_CAMBIOS_APLICABLES',
            'No se enviaron campos editables para esta leccion'
        );
    }

    if (leccion.tipo === 'contenido') {
        const contenido = cambios.contenido !== undefined
            ? cambios.contenido
            : leccion.contenido;

        const videoUrl = cambios.videoUrl !== undefined
            ? cambios.videoUrl
            : leccion.videoUrl;

        if (!contenido && !videoUrl) {
            throw new ErrorAplicacion(
                422,
                'LECCION_SIN_CONTENIDO',
                'La leccion necesita contenido de texto o un enlace de video'
            );
        }
    }

    if (
        leccion.tipo === 'cuestionario'
        && cambios.notaMinima !== undefined
        && cambios.notaMinima !== leccion.notaMinima
    ) {
        const totalIntentos = await Progreso.count({
            where: {
                leccionId: leccion.id,
                intentos: { [Op.gt]: 0 }
            }
        });

        if (totalIntentos > 0) {
            throw new ErrorAplicacion(
                409,
                'CUESTIONARIO_CON_INTENTOS',
                'No se puede cambiar la nota minima de un cuestionario que ya tiene intentos'
            );
        }
    }

    return leccion.update(cambios);
};

export const eliminarLeccion = async (leccion, curso) => {
    await sequelize.transaction(async (transaccion) => {
        const cursoActual = await Curso.findByPk(curso.id, {
            transaction: transaccion,
            lock: transaccion.LOCK.UPDATE
        });

        if (!cursoActual) {
            throw new ErrorAplicacion(
                404,
                'CURSO_NO_ENCONTRADO',
                'El curso no existe'
            );
        }

        const totalLecciones = await Leccion.count({
            where: { cursoId: curso.id },
            transaction: transaccion
        });

        const inscripciones = await Inscripcion.findAll({
            where: { cursoId: curso.id },
            order: [['id', 'ASC']],
            transaction: transaccion,
            lock: transaccion.LOCK.UPDATE
        });

        if (
            totalLecciones <= 1
            && (cursoActual.estado === 'publicado' || inscripciones.length > 0)
        ) {
            throw new ErrorAplicacion(
                422,
                'CURSO_SIN_LECCIONES',
                'El curso debe conservar al menos una leccion'
            );
        }

        await leccion.destroy({ transaction: transaccion });

        const restantes = await Leccion.findAll({
            where: { cursoId: curso.id },
            order: [['orden', 'ASC']],
            transaction: transaccion
        });

        for (const [indice, restante] of restantes.entries()) {
            if (restante.orden !== indice + 1) {
                await restante.update(
                    { orden: indice + 1 },
                    { transaction: transaccion }
                );
            }
        }

        for (const inscripcion of inscripciones) {
            await actualizarCursoCompletado(inscripcion, transaccion);
        }
    });
};

export const reordenarLecciones = async (cursoId, ids) => {
    return sequelize.transaction(async (transaccion) => {
        await Curso.findByPk(cursoId, {
            transaction: transaccion,
            lock: transaccion.LOCK.UPDATE
        });

        const lecciones = await Leccion.findAll({
            where: { cursoId },
            attributes: ['id'],
            transaction: transaccion
        });

        const idsDelCurso = lecciones.map(leccion => leccion.id);

        const ordenCompleto = ids.length === idsDelCurso.length
            && new Set(ids).size === ids.length
            && ids.every(id => idsDelCurso.includes(id));

        if (!ordenCompleto) {
            throw new ErrorAplicacion(
                422,
                'ORDEN_INVALIDO',
                'Debes enviar todas las lecciones del curso sin repetir'
            );
        }

        for (const [indice, id] of ids.entries()) {
            await Leccion.update(
                { orden: indice + 1 },
                {
                    where: { id, cursoId },
                    transaction: transaccion
                }
            );
        }

        return Leccion.findAll({
            where: { cursoId },
            attributes: ['id', 'titulo', 'tipo', 'orden'],
            order: [['orden', 'ASC']],
            transaction: transaccion
        });
    });
};