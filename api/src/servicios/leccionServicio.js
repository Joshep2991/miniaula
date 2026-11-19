import { sequelize, Leccion, Pregunta } from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

const CAMPOS_EDITABLES = {
    contenido: ['titulo', 'contenido', 'videoUrl'],
    cuestionario: ['titulo', 'notaMinima']
};

const seleccionarCampos = (datos, campos) => Object.fromEntries(
    campos
        .filter((campo) => datos[campo] !== undefined)
        .map((campo) => [campo, datos[campo]])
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
    const ultimoOrden = Number(await Leccion.max('orden', { where: { cursoId } })) || 0;

    return Leccion.create({ ...datos, cursoId, orden: ultimoOrden + 1 });
};

export const actualizarLeccion = async (leccion, datos) => {
    const cambios = seleccionarCampos(datos, CAMPOS_EDITABLES[leccion.tipo]);

    if (Object.keys(cambios).length === 0) {
        throw new ErrorAplicacion(
            422,
            'SIN_CAMBIOS_APLICABLES',
            `Ningun campo enviado se puede editar en una leccion de tipo ${leccion.tipo}`
        );
    }

    if (leccion.tipo === 'contenido') {
        const contenido = cambios.contenido !== undefined ? cambios.contenido : leccion.contenido;
        const videoUrl = cambios.videoUrl !== undefined ? cambios.videoUrl : leccion.videoUrl;

        if (!contenido && !videoUrl) {
            throw new ErrorAplicacion(
                422,
                'LECCION_SIN_CONTENIDO',
                'La leccion necesita contenido de texto o un enlace de video'
            );
        }
    }

    return leccion.update(cambios);
};

export const eliminarLeccion = async (leccion, curso) => {
    const totalLecciones = await Leccion.count({ where: { cursoId: curso.id } });

    if (curso.estado === 'publicado' && totalLecciones === 1) {
        throw new ErrorAplicacion(
            422,
            'CURSO_PUBLICADO_SIN_LECCIONES',
            'Un curso publicado necesita al menos una leccion. Archivalo antes de eliminar la ultima.'
        );
    }

    await sequelize.transaction(async (transaccion) => {
        await leccion.destroy({ transaction: transaccion });

        const restantes = await Leccion.findAll({
            where: { cursoId: curso.id },
            order: [['orden', 'ASC']],
            transaction: transaccion
        });

        for (const [indice, restante] of restantes.entries()) {
            if (restante.orden !== indice + 1) {
                await restante.update({ orden: indice + 1 }, { transaction: transaccion });
            }
        }
    });
};

export const reordenarLecciones = async (cursoId, ids) => {
    const lecciones = await Leccion.findAll({ where: { cursoId }, attributes: ['id'] });
    const idsDelCurso = lecciones.map((leccion) => leccion.id);
    const ordenCompleto = ids.length === idsDelCurso.length
        && ids.every((id) => idsDelCurso.includes(id));

    if (!ordenCompleto) {
        throw new ErrorAplicacion(
            422,
            'ORDEN_INVALIDO',
            'Debes enviar todas las lecciones del curso, sin repetir y sin lecciones ajenas'
        );
    }

    await sequelize.transaction(async (transaccion) => {
        for (const [indice, id] of ids.entries()) {
            await Leccion.update(
                { orden: indice + 1 },
                { where: { id }, transaction: transaccion }
            );
        }
    });

    return Leccion.findAll({
        where: { cursoId },
        attributes: ['id', 'titulo', 'tipo', 'orden'],
        order: [['orden', 'ASC']]
    });
};