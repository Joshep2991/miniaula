import { Inscripcion, Leccion, Progreso } from '../modelos/index.js';

const calcularPromedio = (suma, cantidad) => {
    return cantidad > 0 ? Math.round(suma / cantidad) : 0;
};

export const obtenerResumenCurso = async (curso) => {
    const [inscripciones, lecciones] = await Promise.all([
        Inscripcion.findAll({
            where: { cursoId: curso.id },
            attributes: ['id'],
            raw: true
        }),
        Leccion.findAll({
            where: { cursoId: curso.id },
            attributes: ['id', 'titulo', 'tipo', 'orden'],
            order: [['orden', 'ASC'], ['id', 'ASC']],
            raw: true
        })
    ]);

    const totalInscritos = inscripciones.length;
    const totalLecciones = lecciones.length;

    const idsInscripciones = inscripciones.map(
        (inscripcion) => inscripcion.id
    );

    const idsLecciones = lecciones.map(
        (leccion) => leccion.id
    );

    const progresos = totalInscritos > 0 && totalLecciones > 0
        ? await Progreso.findAll({
            where: {
                inscripcionId: idsInscripciones,
                leccionId: idsLecciones
            },
            attributes: [
                'inscripcionId',
                'leccionId',
                'completada',
                'intentos',
                'mejorNota'
            ],
            raw: true
        })
        : [];

    const mapaProgresos = new Map();

    for (const progreso of progresos) {
        mapaProgresos.set(
            `${progreso.inscripcionId}-${progreso.leccionId}`,
            progreso
        );
    }

    const detalleLecciones = lecciones.map((leccion) => ({
        id: leccion.id,
        titulo: leccion.titulo,
        tipo: leccion.tipo,
        orden: leccion.orden,
        estudiantesLlegaron: 0,
        estudiantesCompletaron: 0,
        estudiantesEstancados: 0
    }));

    let cantidadCompletaronCurso = 0;
    let totalCompletadas = 0;
    let sumaNotas = 0;
    let cantidadCuestionariosRespondidos = 0;

    for (const inscripcion of inscripciones) {
        let anterioresCompletadas = true;
        let completadasEstudiante = 0;

        for (const detalle of detalleLecciones) {
            const progreso = mapaProgresos.get(
                `${inscripcion.id}-${detalle.id}`
            );

            const completada = progreso?.completada === true;
            const intentos = progreso?.intentos ?? 0;

            const llego = anterioresCompletadas
                || completada
                || intentos > 0;

            if (llego) {
                detalle.estudiantesLlegaron++;
            }

            if (completada) {
                detalle.estudiantesCompletaron++;
                completadasEstudiante++;
            }

            if (
                detalle.tipo === 'cuestionario'
                && intentos > 0
            ) {
                sumaNotas += progreso.mejorNota ?? 0;
                cantidadCuestionariosRespondidos++;
            }

            anterioresCompletadas =
                anterioresCompletadas && completada;
        }

        totalCompletadas += completadasEstudiante;

        if (
            totalLecciones > 0
            && completadasEstudiante === totalLecciones
        ) {
            cantidadCompletaronCurso++;
        }
    }

    let leccionEstancamiento = null;

    for (const detalle of detalleLecciones) {
        detalle.estudiantesEstancados =
            detalle.estudiantesLlegaron
            - detalle.estudiantesCompletaron;

        if (
            detalle.estudiantesEstancados > 0
            && (
                !leccionEstancamiento
                || detalle.estudiantesEstancados >
                    leccionEstancamiento.estudiantesEstancados
            )
        ) {
            leccionEstancamiento = {
                id: detalle.id,
                titulo: detalle.titulo,
                orden: detalle.orden,
                estudiantesEstancados: detalle.estudiantesEstancados
            };
        }
    }

    const progresoPromedio = calcularPromedio(
        totalCompletadas * 100,
        totalInscritos * totalLecciones
    );

    const notaPromedio = calcularPromedio(
        sumaNotas,
        cantidadCuestionariosRespondidos
    );

    return {
        curso: {
            id: curso.id,
            titulo: curso.titulo,
            estado: curso.estado
        },
        totalInscritos,
        totalLecciones,
        cantidadCompletaronCurso,
        progresoPromedio,
        notaPromedio,
        cantidadCuestionariosRespondidos,
        lecciones: detalleLecciones,
        leccionEstancamiento
    };
};