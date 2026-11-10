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
            <div className="flex flex-col items-center gap-3 py-12" role="status">
                <div className="h-10 w-10 rounded-full border-4 border-slate-300 border-t-blue-600 animate-spin" />
                <p className="text-sm text-slate-600">Cargando...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6 text-center">
                <p className="text-red-700 mb-4">{error}</p>
                {alReintentar && (
                    <button
                        type="button"
                        onClick={alReintentar}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition"
                    >
                        Reintentar
                    </button>
                )}
            </div>
        );
    }

    if (vacio) {
        return <div className="text-center py-12 text-slate-600">{mensajeVacio}</div>;
    }

    return children;
}