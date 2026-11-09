import { Op, literal } from 'sequelize';
import { Curso, Leccion, Usuario } from '../modelos/index.js';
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