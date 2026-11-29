import { Op, literal } from 'sequelize';
import { sequelize, Curso, Leccion, Usuario, Inscripcion, Pregunta } from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

const INSTRUCTOR_PUBLICO = {
    model: Usuario,
    as: 'instructor',
    attributes: ['id', 'nombre']
};

const TOTAL_LECCIONES = [
    literal('(SELECT COUNT(*)::int FROM "lecciones" WHERE "lecciones"."cursoId" = "Curso"."id")'),
    'totalLecciones'
];

const ORDEN_RECIENTES = [['creadoEn', 'DESC'], ['id', 'DESC']];

export const obtenerCursos = async ({ q, categoria, page, limit }) => {
    const donde = { estado: 'publicado' };

    if (q) {
        donde.titulo = { [Op.iLike]: `%${q}%` };
    }

    if (categoria) {
        donde.categoria = categoria;
    }

    const { count, rows } = await Curso.findAndCountAll({
        where: donde,
        attributes: { include: [TOTAL_LECCIONES] },
        include: [INSTRUCTOR_PUBLICO],
        limit,
        offset: (page - 1) * limit,
        order: ORDEN_RECIENTES
    });

    return {
        datos: rows,
        total: count,
        pagina: page,
        totalPaginas: Math.ceil(count / limit)
    };
};

export const obtenerCursoPorId = async (id) => {
    const curso = await Curso.findOne({
        where: { id, estado: 'publicado' },
        include: [
            INSTRUCTOR_PUBLICO,
            {
                model: Leccion,
                as: 'lecciones',
                attributes: ['id', 'titulo', 'tipo', 'orden']
            }
        ],
        order: [[{ model: Leccion, as: 'lecciones' }, 'orden', 'ASC']]
    });

    if (!curso) {
        throw new ErrorAplicacion(404, 'CURSO_NO_ENCONTRADO', 'El curso no existe o no esta disponible');
    }

    return curso;
};

export const obtenerCursosDeInstructor = (instructorId) => Curso.findAll({
    where: { instructorId },
    attributes: { include: [TOTAL_LECCIONES] },
    order: ORDEN_RECIENTES
});

export const crearCurso = (instructorId, datos) => Curso.create({
    ...datos,
    estado: 'borrador',
    instructorId
});

export const actualizarCurso = (curso, datos) => curso.update(datos);

export const eliminarCurso = async (id) => {
    const curso = await Curso.findByPk(id);

    if (!curso) {
        throw new ErrorAplicacion(404, 'NO_ENCONTRADO', 'Curso no encontrado');
    }

    const totalInscritos = await Inscripcion.count({ where: { cursoId: id } });

    if (totalInscritos > 0) {
        throw new ErrorAplicacion(
            409,
            'CURSO_CON_INSCRITOS',
            'No se puede eliminar un curso con estudiantes inscritos, solo archivarlo'
        );
    }

    await curso.destroy();
    return true;
};

const validarPublicacion = async (cursoId, transaccion) => {
    const lecciones = await Leccion.findAll({
        where: { cursoId },
        transaction: transaccion
    });

    if (lecciones.length === 0) {
        throw new ErrorAplicacion(
            422,
            'CURSO_SIN_LECCIONES',
            'No se puede publicar un curso sin lecciones'
        );
    }

    for (const leccion of lecciones) {
        if (leccion.tipo !== 'cuestionario') continue;

        const totalPreguntas = await Pregunta.count({
            where: { leccionId: leccion.id },
            transaction: transaccion
        });

        if (totalPreguntas === 0) {
            throw new ErrorAplicacion(
                422,
                'CUESTIONARIO_SIN_PREGUNTAS',
                `El cuestionario "${leccion.titulo}" necesita al menos una pregunta`
            );
        }
    }
};

export const cambiarEstadoCurso = async (id, estado) => {
    return sequelize.transaction(async (transaccion) => {
        const curso = await Curso.findByPk(id, {
            transaction: transaccion,
            lock: transaccion.LOCK.UPDATE
        });

        if (!curso) {
            throw new ErrorAplicacion(404, 'NO_ENCONTRADO', 'Curso no encontrado');
        }

        if (estado === 'publicado') {
            await validarPublicacion(id, transaccion);
        }

        return curso.update({ estado }, {
            transaction: transaccion
        });
    });
};