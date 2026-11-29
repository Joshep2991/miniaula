import { sequelize, Inscripcion, Leccion, Pregunta, Progreso } from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';
import {
    verificarLeccionDesbloqueada,
    actualizarCursoCompletado
} from './aprendizajeServicio.js';

const MAX_INTENTOS = 3;

export const registrarIntentoCuestionario = async (leccion, inscripcion, respuestas) => {
    return sequelize.transaction(async (transaccion) => {
        const inscripcionActual = await Inscripcion.findByPk(inscripcion.id, {
            transaction: transaccion,
            lock: transaccion.LOCK.UPDATE
        });

        if (!inscripcionActual) {
            throw new ErrorAplicacion(403, 'NO_INSCRITO', 'La inscripcion ya no existe');
        }

        await verificarLeccionDesbloqueada(leccion, inscripcionActual.id, transaccion);

        if (leccion.tipo !== 'cuestionario') {
            throw new ErrorAplicacion(
                422,
                'TIPO_LECCION_INVALIDO',
                'Solo se pueden enviar intentos en cuestionarios'
            );
        }

        const preguntas = await Pregunta.findAll({
            where: { leccionId: leccion.id },
            order: [['id', 'ASC']],
            transaction: transaccion
        });

        if (preguntas.length === 0) {
            throw new ErrorAplicacion(
                422,
                'CUESTIONARIO_SIN_PREGUNTAS',
                'El cuestionario no tiene preguntas configuradas'
            );
        }

        const mapaRespuestas = new Map();

        for (const item of respuestas) {
            if (mapaRespuestas.has(item.preguntaId)) {
                throw new ErrorAplicacion(
                    422,
                    'RESPUESTAS_DUPLICADAS',
                    'No puedes responder la misma pregunta mas de una vez'
                );
            }

            mapaRespuestas.set(item.preguntaId, item.indiceSeleccionado);
        }

        if (mapaRespuestas.size !== preguntas.length) {
            throw new ErrorAplicacion(
                422,
                'RESPUESTAS_INCOMPLETAS',
                'Debes responder todas las preguntas del cuestionario'
            );
        }

        let aciertos = 0;

        for (const pregunta of preguntas) {
            if (!mapaRespuestas.has(pregunta.id)) {
                throw new ErrorAplicacion(
                    422,
                    'PREGUNTA_INVALIDA',
                    'Las respuestas no corresponden al cuestionario'
                );
            }

            const indice = mapaRespuestas.get(pregunta.id);

            if (indice < 0 || indice >= pregunta.opciones.length) {
                throw new ErrorAplicacion(
                    422,
                    'OPCION_INVALIDA',
                    'Una de las opciones seleccionadas esta fuera de rango'
                );
            }

            if (indice === pregunta.indiceCorrecto) {
                aciertos++;
            }
        }

        const [progreso] = await Progreso.findOrCreate({
            where: {
                inscripcionId: inscripcionActual.id,
                leccionId: leccion.id
            },
            defaults: {
                completada: false,
                intentos: 0,
                mejorNota: 0,
                actualizadoEn: new Date()
            },
            transaction: transaccion
        });

        if (progreso.intentos >= MAX_INTENTOS) {
            throw new ErrorAplicacion(
                403,
                'LIMITE_INTENTOS_ALCANZADO',
                'Ya utilizaste los 3 intentos permitidos'
            );
        }

        const notaObtenida = Math.round((aciertos / preguntas.length) * 100);
        const intentosUsados = progreso.intentos + 1;
        const mejorNota = Math.max(progreso.mejorNota, notaObtenida);
        const notaMinima = leccion.notaMinima ?? 70;
        const aprobado = notaObtenida >= notaMinima;
        const completada = progreso.completada || mejorNota >= notaMinima;

        await progreso.update({
            intentos: intentosUsados,
            mejorNota,
            completada,
            actualizadoEn: new Date()
        }, {
            transaction: transaccion
        });

        const cursoCompletado = await actualizarCursoCompletado(
            inscripcionActual,
            transaccion
        );

        return {
            mensaje: aprobado ? 'Cuestionario aprobado' : 'Cuestionario no aprobado',
            notaObtenida,
            mejorNota,
            notaMinima,
            aprobado,
            completada,
            intentosUsados,
            intentosRestantes: MAX_INTENTOS - intentosUsados,
            cursoCompletado
        };
    });
};

export const obtenerProgresoCurso = async (curso, inscripcion) => {
    const lecciones = await Leccion.findAll({
        where: { cursoId: curso.id },
        attributes: ['id', 'titulo', 'tipo', 'orden', 'notaMinima'],
        order: [['orden', 'ASC']]
    });

    const progresos = await Progreso.findAll({
        where: { inscripcionId: inscripcion.id }
    });

    const mapaProgreso = new Map(
        progresos.map(progreso => [progreso.leccionId, progreso])
    );

    let anterioresCompletadas = true;
    let leccionesCompletadas = 0;

    const detalleLecciones = lecciones.map(leccion => {
        const progreso = mapaProgreso.get(leccion.id);
        const completada = progreso?.completada ?? false;

        const estado = !anterioresCompletadas
            ? 'bloqueada'
            : completada ? 'completada' : 'actual';

        if (completada) {
            leccionesCompletadas++;
        }

        anterioresCompletadas = anterioresCompletadas && completada;

        return {
            id: leccion.id,
            titulo: leccion.titulo,
            tipo: leccion.tipo,
            orden: leccion.orden,
            notaMinima: leccion.notaMinima,
            estado,
            completada,
            intentos: progreso?.intentos ?? 0,
            mejorNota: progreso?.mejorNota ?? 0
        };
    });

    const totalLecciones = lecciones.length;
    const porcentajeAvance = totalLecciones > 0
        ? Math.round((leccionesCompletadas / totalLecciones) * 100)
        : 0;

    return {
        curso: {
            id: curso.id,
            titulo: curso.titulo,
            estado: curso.estado
        },
        completado: totalLecciones > 0 && leccionesCompletadas === totalLecciones,
        totalLecciones,
        leccionesCompletadas,
        porcentajeAvance,
        lecciones: detalleLecciones
    };
};