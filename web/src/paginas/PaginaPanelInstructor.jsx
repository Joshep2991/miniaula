import { Link, useParams } from 'react-router-dom';
import { usePeticion } from '../hooks/usePeticion.js';
import { obtenerResumenCurso } from '../servicios/cursos.servicio.js';
import EstadoVista from '../componentes/EstadoVista.jsx';

const ESTADOS_CURSO = {
    borrador: { texto: 'Borrador', clase: 'bg-amber-100 text-amber-800' },
    publicado: { texto: 'Publicado', clase: 'bg-green-100 text-green-800' },
    archivado: { texto: 'Archivado', clase: 'bg-slate-200 text-slate-700' }
};

export default function PaginaPanelInstructor() {
    const { id } = useParams();
    const { datos, cargando, error, recargar } = usePeticion(obtenerResumenCurso, id);

    const estadoCurso = ESTADOS_CURSO[datos?.curso?.estado] ?? ESTADOS_CURSO.borrador;
    const lecciones = datos?.lecciones ?? [];
    const totalInscritos = datos?.totalInscritos ?? 0;

    return (
        <section>
            <Link
                to="/instructor/cursos"
                className="inline-block text-blue-600 hover:underline font-medium mb-4"
            >
                &larr; Volver a mis cursos
            </Link>

            <EstadoVista
                cargando={cargando}
                error={error}
                vacio={Boolean(datos) && !datos.curso}
                mensajeVacio="No se encontro el resumen del curso"
                alReintentar={recargar}
            >
                {datos?.curso && (
                    <div className="space-y-5">
                        <header className="bg-white rounded-xl shadow-md p-4 sm:p-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                    <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                                        Panel del curso
                                    </span>
                                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${estadoCurso.clase}`}>
                                        {estadoCurso.texto}
                                    </span>
                                </div>

                                <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 break-words">
                                    {datos.curso.titulo}
                                </h1>
                            </div>

                            <Link
                                to={`/instructor/cursos/${datos.curso.id}/editar`}
                                className="inline-block self-start sm:self-auto bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium text-sm px-4 py-2 rounded-lg transition"
                            >
                                Editar curso
                            </Link>
                        </header>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="bg-white rounded-xl shadow-md p-4">
                                <p className="text-sm text-slate-500">Inscritos</p>
                                <p className="text-3xl font-bold text-slate-800 mt-1">
                                    {datos.totalInscritos}
                                </p>
                            </div>

                            <div className="bg-white rounded-xl shadow-md p-4">
                                <p className="text-sm text-slate-500">Progreso promedio</p>
                                <p className="text-3xl font-bold text-blue-600 mt-1">
                                    {datos.progresoPromedio}%
                                </p>
                            </div>

                            <div className="bg-white rounded-xl shadow-md p-4">
                                <p className="text-sm text-slate-500">Nota promedio</p>
                                <p className="text-3xl font-bold text-slate-800 mt-1">
                                    {datos.notaPromedio}/100
                                </p>
                                {datos.cantidadCuestionariosRespondidos === 0 && (
                                    <p className="text-xs text-slate-500 mt-1">
                                        Todavia no hay evaluaciones respondidas
                                    </p>
                                )}
                            </div>

                            <div className="bg-white rounded-xl shadow-md p-4">
                                <p className="text-sm text-slate-500">Completaron</p>
                                <p className="text-3xl font-bold text-green-700 mt-1">
                                    {datos.cantidadCompletaronCurso}
                                </p>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h2 className="text-lg font-bold text-slate-800">
                                    Estudiantes que llegaron a cada leccion
                                </h2>
                                <span className="text-sm text-slate-500">
                                    {datos.totalLecciones} lecciones
                                </span>
                            </div>

                            {lecciones.length === 0 ? (
                                <p className="text-sm text-slate-500 text-center py-6 bg-slate-50 rounded-lg">
                                    Este curso todavia no tiene lecciones
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {lecciones.map((leccion) => {
                                        const porcentajeLlegaron = totalInscritos > 0
                                            ? Math.round((leccion.estudiantesLlegaron / totalInscritos) * 100)
                                            : 0;
                                        const esEstancamiento = datos.leccionEstancamiento?.id === leccion.id;

                                        return (
                                            <div
                                                key={leccion.id}
                                                className={`rounded-lg border p-3 sm:p-4 space-y-2 ${
                                                    esEstancamiento
                                                        ? 'bg-amber-50 border-amber-300'
                                                        : 'bg-slate-50 border-slate-200'
                                                }`}
                                            >
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                                                        <span className="text-sm font-semibold text-slate-800 break-words">
                                                            {leccion.orden}. {leccion.titulo}
                                                        </span>
                                                        <span
                                                            className={`text-xs font-medium px-2 py-0.5 rounded ${
                                                                leccion.tipo === 'cuestionario'
                                                                    ? 'bg-purple-100 text-purple-700'
                                                                    : 'bg-blue-100 text-blue-700'
                                                            }`}
                                                        >
                                                            {leccion.tipo === 'cuestionario' ? 'Cuestionario' : 'Contenido'}
                                                        </span>
                                                        {esEstancamiento && (
                                                            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-200 text-amber-900">
                                                                Mayor caida
                                                            </span>
                                                        )}
                                                    </div>

                                                    <span className="text-xs sm:text-sm text-slate-600">
                                                        Llegaron: {leccion.estudiantesLlegaron}/{totalInscritos} ({porcentajeLlegaron}%) - Completaron: {leccion.estudiantesCompletaron}
                                                    </span>
                                                </div>

                                                <div
                                                    className="w-full h-3 bg-slate-200 rounded-full overflow-hidden"
                                                    role="progressbar"
                                                    aria-label={`Estudiantes que llegaron a ${leccion.titulo}`}
                                                    aria-valuenow={porcentajeLlegaron}
                                                    aria-valuemin={0}
                                                    aria-valuemax={100}
                                                >
                                                    <div
                                                        className={`h-full rounded-full transition-all duration-300 ${
                                                            esEstancamiento ? 'bg-amber-500' : 'bg-blue-600'
                                                        }`}
                                                        style={{ width: `${porcentajeLlegaron}%` }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            <div className="border-t border-slate-200 pt-4">
                                {datos.leccionEstancamiento ? (
                                    <p className="text-sm font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
                                        Mayor caida: {datos.leccionEstancamiento.estudiantesEstancados} estudiantes se detienen en {datos.leccionEstancamiento.titulo}
                                    </p>
                                ) : (
                                    <p className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3">
                                        No se registran estudiantes pendientes en ninguna leccion
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </EstadoVista>
        </section>
    );
}