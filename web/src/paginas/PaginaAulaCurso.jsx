import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePeticion } from '../hooks/usePeticion.js';
import {
    obtenerProgresoCurso,
    obtenerLeccionEstudiante,
    completarLeccion
} from '../servicios/aprendizaje.servicio.js';
import { obtenerMensajeError } from '../utilidades/errores.js';
import EstadoVista from '../componentes/EstadoVista.jsx';
import Alerta from '../componentes/Alerta.jsx';

const ESTADOS_LECCION = {
    completada: {
        texto: 'Hecha',
        simbolo: '✓',
        clases: 'bg-green-100 text-green-700'
    },
    actual: {
        texto: 'Actual',
        simbolo: '▶',
        clases: 'bg-blue-100 text-blue-700'
    },
    bloqueada: {
        texto: 'Bloqueada',
        simbolo: '🔒',
        clases: 'bg-slate-100 text-slate-500'
    }
};

function obtenerEnlaceSeguro(enlace) {
    if (!enlace) {
        return null;
    }

    try {
        const url = new URL(enlace);

        if (url.protocol === 'https:' || url.protocol === 'http:') {
            return url.href;
        }

        return null;
    } catch {
        return null;
    }
}

function BarraProgreso({
    totalLecciones,
    leccionesCompletadas,
    porcentajeAvance
}) {
    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-slate-600">
                    {leccionesCompletadas} de {totalLecciones} lecciones completadas
                </p>

                <span className="font-bold text-blue-600">
                    {porcentajeAvance}%
                </span>
            </div>

            <div
                className="w-full h-3 bg-slate-200 rounded-full overflow-hidden"
                role="progressbar"
                aria-label="Progreso del curso"
                aria-valuenow={porcentajeAvance}
                aria-valuemin={0}
                aria-valuemax={100}
            >
                <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-300"
                    style={{ width: `${porcentajeAvance}%` }}
                />
            </div>
        </div>
    );
}

function TemarioCurso({
    lecciones,
    leccionSeleccionada,
    alSeleccionar,
    guardando
}) {
    return (
        <aside className="bg-white rounded-xl shadow-md p-4">
            <h2 className="text-lg font-bold text-slate-800 mb-4">
                Temario del curso
            </h2>

            <div className="space-y-2">
                {lecciones.map((leccion, indice) => {
                    const estado = ESTADOS_LECCION[leccion.estado];
                    const bloqueada = leccion.estado === 'bloqueada';
                    const seleccionada = leccion.id === leccionSeleccionada;

                    return (
                        <button
                            key={leccion.id}
                            type="button"
                            disabled={bloqueada || guardando}
                            onClick={() => alSeleccionar(leccion.id)}
                            aria-current={seleccionada ? 'true' : undefined}
                            className={`w-full text-left p-3 rounded-lg border transition ${
                                bloqueada
                                    ? 'bg-slate-50 border-slate-200 opacity-70 cursor-not-allowed'
                                    : seleccionada
                                        ? 'bg-blue-50 border-blue-500'
                                        : 'bg-white border-slate-200 hover:bg-blue-50 hover:border-blue-300'
                            }`}
                        >
                            <div className="flex items-start gap-3">
                                <span
                                    aria-hidden="true"
                                    className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-sm font-bold ${estado.clases}`}
                                >
                                    {estado.simbolo}
                                </span>

                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-semibold text-slate-800 break-words">
                                        {indice + 1}. {leccion.titulo}
                                    </p>

                                    <p className="text-xs text-slate-500 mt-1">
                                        {leccion.tipo === 'cuestionario'
                                            ? 'Cuestionario'
                                            : 'Contenido'}
                                    </p>

                                    <span
                                        className={`inline-block text-xs font-medium px-2 py-1 rounded mt-2 ${estado.clases}`}
                                    >
                                        {estado.texto}
                                    </span>
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>
        </aside>
    );
}

function ContenidoLeccion({
    leccion,
    progreso,
    guardando,
    alCompletar
}) {
    const enlaceVideo = obtenerEnlaceSeguro(leccion.videoUrl);

    return (
        <div className="space-y-6">
            {enlaceVideo && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center">
                    <div className="w-14 h-14 mx-auto mb-3 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl">
                        ▶
                    </div>

                    <h3 className="font-semibold text-slate-800 mb-2">
                        Video de la leccion
                    </h3>

                    <a
                        href={enlaceVideo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-blue-600 hover:underline font-medium"
                    >
                        Ver video
                    </a>
                </div>
            )}

            <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-3">
                    Contenido
                </h3>

                <p className="text-slate-700 leading-relaxed whitespace-pre-wrap break-words">
                    {leccion.contenido || 'Esta leccion no contiene texto adicional.'}
                </p>
            </div>

            <div className="border-t border-slate-200 pt-5">
                {progreso.completada ? (
                    <div className="bg-green-50 text-green-700 border border-green-200 rounded-lg p-3 text-center font-medium">
                        ✓ Leccion completada
                    </div>
                ) : (
                    <button
                        type="button"
                        disabled={guardando}
                        onClick={() => alCompletar(leccion.id)}
                        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-5 py-3 rounded-lg transition"
                    >
                        {guardando
                            ? 'Guardando progreso...'
                            : 'Marcar como completada'}
                    </button>
                )}
            </div>
        </div>
    );
}

function CuestionarioPendiente({ leccion, progreso }) {
    return (
        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-500">
                        Preguntas
                    </p>

                    <p className="text-xl font-bold text-slate-800">
                        {leccion.preguntas?.length ?? 0}
                    </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-500">
                        Nota minima
                    </p>

                    <p className="text-xl font-bold text-slate-800">
                        {leccion.notaMinima}/100
                    </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-500">
                        Intentos usados
                    </p>

                    <p className="text-xl font-bold text-slate-800">
                        {progreso.intentos}/3
                    </p>
                </div>
            </div>

            {progreso.completada ? (
                <div className="bg-green-50 text-green-700 border border-green-200 rounded-lg p-4">
                    Cuestionario aprobado. Mejor nota: {progreso.mejorNota}/100.
                </div>
            ) : (
                <div className="bg-blue-50 border border-blue-200 text-blue-700 rounded-lg p-4">
                    Debes aprobar este cuestionario para continuar con el curso.
                    La interfaz de evaluacion estara disponible proximamente.
                </div>
            )}
        </div>
    );
}

function DetalleLeccion({
    leccionId,
    indice,
    totalLecciones,
    anterior,
    siguiente,
    guardando,
    alSeleccionar,
    alCompletar
}) {
    const { datos, cargando, error, recargar } = usePeticion(
        obtenerLeccionEstudiante,
        leccionId
    );

    return (
        <article className="min-w-0 bg-white rounded-xl shadow-md p-4 sm:p-6">
            <EstadoVista
                cargando={cargando}
                error={error}
                vacio={Boolean(datos) && !datos.leccion}
                mensajeVacio="No se encontro la leccion"
                alReintentar={recargar}
            >
                {datos?.leccion && (
                    <div className="space-y-6">
                        <div className="border-b border-slate-200 pb-4">
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                <span className="text-sm text-slate-500">
                                    Leccion {indice + 1} de {totalLecciones}
                                </span>

                                <span
                                    className={`text-xs font-semibold px-2 py-1 rounded ${
                                        datos.leccion.tipo === 'cuestionario'
                                            ? 'bg-purple-100 text-purple-700'
                                            : 'bg-blue-100 text-blue-700'
                                    }`}
                                >
                                    {datos.leccion.tipo === 'cuestionario'
                                        ? 'Cuestionario'
                                        : 'Contenido'}
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold text-slate-800 break-words">
                                {datos.leccion.titulo}
                            </h2>
                        </div>

                        {datos.leccion.tipo === 'contenido' ? (
                            <ContenidoLeccion
                                leccion={datos.leccion}
                                progreso={datos.progreso}
                                guardando={guardando}
                                alCompletar={alCompletar}
                            />
                        ) : (
                            <CuestionarioPendiente
                                leccion={datos.leccion}
                                progreso={datos.progreso}
                            />
                        )}

                        <div className="flex flex-col sm:flex-row justify-between gap-3 border-t border-slate-200 pt-5">
                            <button
                                type="button"
                                disabled={
                                    !anterior ||
                                    anterior.estado === 'bloqueada' ||
                                    guardando
                                }
                                onClick={() => alSeleccionar(anterior.id)}
                                className="border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed font-medium px-4 py-2 rounded-lg transition"
                            >
                                &larr; Anterior
                            </button>

                            <button
                                type="button"
                                disabled={
                                    !siguiente ||
                                    siguiente.estado === 'bloqueada' ||
                                    guardando
                                }
                                onClick={() => alSeleccionar(siguiente.id)}
                                className="bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-40 disabled:cursor-not-allowed font-medium px-4 py-2 rounded-lg transition"
                            >
                                Siguiente leccion &rarr;
                            </button>
                        </div>
                    </div>
                )}
            </EstadoVista>
        </article>
    );
}

function AulaCurso({ cursoId }) {
    const { datos, cargando, error, recargar } = usePeticion(
        obtenerProgresoCurso,
        cursoId
    );

    const [leccionSeleccionada, setLeccionSeleccionada] = useState(null);
    const [guardando, setGuardando] = useState(false);
    const [alerta, setAlerta] = useState(null);

    const lecciones = datos?.lecciones ?? [];

    const seleccionValida = lecciones.find(
        (leccion) =>
            leccion.id === leccionSeleccionada &&
            leccion.estado !== 'bloqueada'
    );

    const leccionActual =
        seleccionValida ??
        lecciones.find((leccion) => leccion.estado === 'actual') ??
        lecciones.find((leccion) => leccion.estado === 'completada');

    const indiceActual = lecciones.findIndex(
        (leccion) => leccion.id === leccionActual?.id
    );

    const seleccionarLeccion = (id) => {
        const leccion = lecciones.find((registro) => registro.id === id);

        if (!leccion || leccion.estado === 'bloqueada' || guardando) {
            return;
        }

        setAlerta(null);
        setLeccionSeleccionada(id);
    };

    const marcarCompletada = async (id) => {
        if (guardando) {
            return;
        }

        setGuardando(true);
        setAlerta(null);

        try {
            const resultado = await completarLeccion(id);

            setLeccionSeleccionada(id);

            setAlerta({
                tipo: 'exito',
                texto: resultado.cursoCompletado
                    ? 'Felicidades, completaste el curso'
                    : resultado.mensaje || 'Leccion completada con exito'
            });

            recargar();
        } catch (error) {
            setAlerta({
                tipo: 'error',
                texto: obtenerMensajeError(
                    error,
                    'No se pudo completar la leccion'
                )
            });
        } finally {
            setGuardando(false);
        }
    };

    return (
        <section>
            <Link
                to="/mis-cursos"
                className="inline-block text-blue-600 hover:underline font-medium mb-4"
            >
                &larr; Volver a mis cursos
            </Link>

            <Alerta
                alerta={alerta}
                alCerrar={() => setAlerta(null)}
            />

            <EstadoVista
                cargando={cargando}
                error={error}
                vacio={Boolean(datos) && !datos.curso}
                mensajeVacio="No se encontro el curso"
                alReintentar={recargar}
            >
                {datos?.curso && (
                    <div className="space-y-5">
                        <header className="bg-white rounded-xl shadow-md p-4 sm:p-6">
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                                    Aula virtual
                                </span>

                                {datos.curso.estado === 'archivado' && (
                                    <span className="bg-slate-100 text-slate-600 text-xs font-semibold px-3 py-1 rounded-full">
                                        Archivado
                                    </span>
                                )}

                                {datos.completado && (
                                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                                        Curso completado
                                    </span>
                                )}
                            </div>

                            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-5 break-words">
                                {datos.curso.titulo}
                            </h1>

                            <BarraProgreso
                                totalLecciones={datos.totalLecciones}
                                leccionesCompletadas={datos.leccionesCompletadas}
                                porcentajeAvance={datos.porcentajeAvance}
                            />
                        </header>

                        {lecciones.length === 0 ? (
                            <div className="bg-white rounded-xl shadow-md p-6">
                                <EstadoVista
                                    vacio={true}
                                    mensajeVacio="Este curso no tiene lecciones disponibles"
                                />
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-5 items-start">
                                <TemarioCurso
                                    lecciones={lecciones}
                                    leccionSeleccionada={leccionActual?.id}
                                    alSeleccionar={seleccionarLeccion}
                                    guardando={guardando}
                                />

                                {leccionActual ? (
                                    <DetalleLeccion
                                        key={leccionActual.id}
                                        leccionId={leccionActual.id}
                                        indice={indiceActual}
                                        totalLecciones={lecciones.length}
                                        anterior={lecciones[indiceActual - 1]}
                                        siguiente={lecciones[indiceActual + 1]}
                                        guardando={guardando}
                                        alSeleccionar={seleccionarLeccion}
                                        alCompletar={marcarCompletada}
                                    />
                                ) : (
                                    <div className="bg-white rounded-xl shadow-md p-6 text-center text-slate-500">
                                        No tienes lecciones desbloqueadas
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </EstadoVista>
        </section>
    );
}

export default function PaginaAulaCurso() {
    const { id } = useParams();

    return <AulaCurso key={id} cursoId={id} />;
}