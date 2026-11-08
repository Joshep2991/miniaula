import { Op } from 'sequelize';
import { Curso, Leccion } from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

export const obtenerCursos = async (query = {}) => {
    const page = parseInt(query.page, 10) || 1;
    const limit = parseInt(query.limit, 10) || 6;
    const offset = (page - 1) * limit;
    const where = { estado: 'publicado' };

    if (query.q) {
        where.titulo = { [Op.iLike]: `%${query.q}%` };
    }
    if (query.categoria) {
        where.categoria = query.categoria;
    }

    const { count, rows } = await Curso.findAndCountAll({
        where,
        limit,
        offset,
        order: [['creadoEn', 'DESC']]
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
            {
                model: Leccion,
                attributes: ['id', 'titulo', 'tipo', 'orden']
            }
        ],
        order: [[Leccion, 'orden', 'ASC']]
    });

    if (!curso) {
        throw new ErrorAplicacion(404, 'CURSO_NO_ENCONTRADO', 'El curso no existe o no esta disponible');
    }

    return curso;
};