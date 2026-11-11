import { Link } from 'react-router-dom';

const ESTADOS = {
    borrador: { texto: 'Borrador', clase: 'bg-amber-100 text-amber-800' },
    publicado: { texto: 'Publicado', clase: 'bg-green-100 text-green-800' },
    archivado: { texto: 'Archivado', clase: 'bg-slate-200 text-slate-700' }
};

const BASE_BOTON = 'inline-block px-3 py-1 rounded-lg border text-sm font-medium transition disabled:opacity-50';
const BOTON_NEUTRO = `${BASE_BOTON} bg-white border-slate-300 text-slate-700 hover:bg-slate-100`;
const BOTON_ACCION = `${BASE_BOTON} bg-blue-50 border-blue-600 text-blue-700 hover:bg-blue-100`;
const BOTON_PELIGRO = `${BASE_BOTON} bg-white border-red-300 text-red-600 hover:bg-red-50`;
const BOTON_PELIGRO_SOLIDO = `${BASE_BOTON} bg-red-600 border-red-600 text-white hover:bg-red-700`;

const textoLecciones = (total) => `${total} ${total === 1 ? 'leccion' : 'lecciones'}`;

export default function TarjetaCursoInstructor({
    curso,
    ocupado,
    confirmandoEliminar,
    alCambiarEstado,
    alPedirEliminar,
    alCancelarEliminar,
    alConfirmarEliminar
}) {
    const estado = ESTADOS[curso.estado] ?? ESTADOS.borrador;

    return (
        <article className="bg-white rounded-xl shadow-md p-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="hidden sm:flex h-16 w-24 shrink-0 rounded-lg bg-slate-200 items-center justify-center text-xs text-slate-500">
                Portada
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold text-slate-800">{curso.titulo}</h2>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${estado.clase}`}>
                        {estado.texto}
                    </span>
                </div>
                <p className="text-sm text-slate-500">
                    {curso.categoria} - {curso.nivel} - {textoLecciones(curso.totalLecciones)}
                </p>
            </div>

            {confirmandoEliminar ? (
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-slate-700">¿Eliminar este curso?</span>
                    <button
                        type="button"
                        disabled={ocupado}
                        onClick={alConfirmarEliminar}
                        className={BOTON_PELIGRO_SOLIDO}
                    >
                        Si, eliminar
                    </button>
                    <button
                        type="button"
                        disabled={ocupado}
                        onClick={alCancelarEliminar}
                        className={BOTON_NEUTRO}
                    >
                        Cancelar
                    </button>
                </div>
            ) : (
                <div className="flex flex-wrap gap-2">
                    <Link to={`/instructor/cursos/${curso.id}/editar`} className={BOTON_NEUTRO}>
                        Editar curso
                    </Link>
                    <Link to={`/instructor/cursos/${curso.id}/panel`} className={BOTON_NEUTRO}>
                        Ver panel
                    </Link>

                    {curso.estado === 'publicado' ? (
                        <button
                            type="button"
                            disabled={ocupado}
                            onClick={() => alCambiarEstado('archivado')}
                            className={BOTON_ACCION}
                        >
                            Archivar
                        </button>
                    ) : (
                        <button
                            type="button"
                            disabled={ocupado}
                            onClick={() => alCambiarEstado('publicado')}
                            className={BOTON_ACCION}
                        >
                            Publicar
                        </button>
                    )}

                    <button
                        type="button"
                        disabled={ocupado}
                        onClick={alPedirEliminar}
                        className={BOTON_PELIGRO}
                    >
                        Eliminar
                    </button>
                </div>
            )}
        </article>
    );
}