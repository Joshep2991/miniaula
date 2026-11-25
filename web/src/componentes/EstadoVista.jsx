export default function EstadoVista({
    cargando,
    error,
    vacio,
    mensajeVacio = 'No hay resultados',
    alReintentar,
    children
}) {
    if (cargando) {
        return (
            <div
                className="w-full flex flex-col items-center justify-center gap-3 px-4 py-10 sm:py-12"
                role="status"
                aria-live="polite"
                aria-busy="true"
            >
                <div
                    className="h-10 w-10 rounded-full border-4 border-slate-300 border-t-blue-600 animate-spin motion-reduce:animate-none"
                    aria-hidden="true"
                />

                <p className="text-sm text-slate-600 text-center">
                    Cargando datos...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div
                role="alert"
                className="w-full max-w-md mx-auto bg-white border border-red-200 rounded-xl shadow-sm p-4 sm:p-6 text-center"
            >
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                    <svg
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v6" />
                        <path d="M12 17h.01" />
                    </svg>
                </div>

                <h2 className="font-semibold text-slate-800 mb-2">
                    No se pudo completar la consulta
                </h2>

                <p className="text-sm text-red-700 break-words mb-4">
                    {error}
                </p>

                {alReintentar && (
                    <button
                        type="button"
                        onClick={alReintentar}
                        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg transition"
                    >
                        Reintentar
                    </button>
                )}
            </div>
        );
    }

    if (vacio) {
        return (
            <div
                role="status"
                className="w-full bg-white border border-dashed border-slate-300 rounded-xl text-center px-4 py-10 sm:py-12"
            >
                <div className="w-14 h-14 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                    <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M4 7h16l2 8v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-4l2-8Z" />
                        <path d="M2 15h6l2 3h4l2-3h6" />
                    </svg>
                </div>

                <h2 className="font-semibold text-slate-700 mb-2">
                    Sin resultados
                </h2>

                <p className="text-sm text-slate-500 break-words">
                    {mensajeVacio}
                </p>
            </div>
        );
    }

    return children;
}