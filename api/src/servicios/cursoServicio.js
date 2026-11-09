import { Op, literal } from 'sequelize';
import { Curso, Leccion, Usuario, Inscripcion } from '../modelos/index.js';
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
    if (!curso) throw new ErrorAplicacion(404, 'NO_ENCONTRADO', 'Curso no encontrado');

    const totalInscritos = await Inscripcion.count({ where: { cursoId: id } });
    if (totalInscritos > 0) {
        throw new ErrorAplicacion(409, 'CURSO_CON_INSCRITOS', 'No se puede eliminar un curso con estudiantes inscritos, solo archivarlo.');
    }

    await curso.destroy();
    return true;
};

export const cambiarEstadoCurso = async (id, estado) => {
    const curso = await Curso.findByPk(id);
    if (!curso) throw new ErrorAplicacion(404, 'NO_ENCONTRADO', 'Curso no encontrado');

    if (estado === 'publicado') {
        const totalLecciones = await Leccion.count({ where: { cursoId: id } });
        if (totalLecciones === 0) {
            throw new ErrorAplicacion(422, 'CURSO_SIN_LECCIONES', 'No se puede publicar un curso sin lecciones.');
        }
    }

    curso.estado = estado;
    await curso.save();
    return curso;
};