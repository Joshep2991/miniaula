import { fn, col } from 'sequelize';
import { Curso, Inscripcion, Leccion, Progreso, Usuario } from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

const errorYaInscrito = () => new ErrorAplicacion(
    409,
    'YA_INSCRITO',
    'Ya estas inscrito en este curso'
);

const contarPorGrupo = async (modelo, campoGrupo, donde) => {
    const filas = await modelo.findAll({
        attributes: [campoGrupo, [fn('COUNT', col('id')), 'total']],
        where: donde,
        group: [campoGrupo],
        raw: true
    });

    return new Map(filas.map((fila) => [fila[campoGrupo], Number(fila.total)]));
};

export const calcularPorcentajeAvance = (completadas, total) => {
    if (total === 0) {
        return 0;
    }

    return Math.min(100, Math.round((completadas / total) * 100));
};

export const inscribirEstudiante = async (estudianteId, cursoId) => {
    const curso = await Curso.findOne({ where: { id: cursoId, estado: 'publicado' } });

    if (!curso) {
        throw new ErrorAplicacion(404, 'CURSO_NO_ENCONTRADO', 'El curso no existe o no esta disponible');
    }

    const existente = await Inscripcion.findOne({ where: { estudianteId, cursoId } });

    if (existente) {
        throw errorYaInscrito();
    }

    try {
        return await Inscripcion.create({ estudianteId, cursoId });
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            throw errorYaInscrito();
        }
        throw error;
    }
};

export const obtenerCursosDelEstudiante = async (estudianteId) => {
    const inscripciones = await Inscripcion.findAll({
        where: { estudianteId },
        include: [{
            model: Curso,
            include: [{ model: Usuario, as: 'instructor', attributes: ['id', 'nombre'] }]
        }],
        order: [['fechaInscripcion', 'DESC'], ['id', 'DESC']]
    });

    if (inscripciones.length === 0) {
        return [];
    }

    const idsCursos = inscripciones.map((inscripcion) => inscripcion.cursoId);
    const idsInscripciones = inscripciones.map((inscripcion) => inscripcion.id);

    const [totales, completadas] = await Promise.all([
        contarPorGrupo(Leccion, 'cursoId', { cursoId: idsCursos }),
        contarPorGrupo(Progreso, 'inscripcionId', { inscripcionId: idsInscripciones, completada: true })
    ]);

    return inscripciones.map((inscripcion) => {
        const { Curso: curso } = inscripcion;
        const totalLecciones = totales.get(inscripcion.cursoId) ?? 0;
        const leccionesCompletadas = completadas.get(inscripcion.id) ?? 0;

        return {
            id: curso.id,
            inscripcionId: inscripcion.id,
            titulo: curso.titulo,
            categoria: curso.categoria,
            nivel: curso.nivel,
            estado: curso.estado,
            instructor: curso.instructor,
            fechaInscripcion: inscripcion.fechaInscripcion,
            totalLecciones,
            leccionesCompletadas,
            porcentajeAvance: calcularPorcentajeAvance(leccionesCompletadas, totalLecciones)
        };
    });
};