const claseBase = 'px-3 py-1 rounded-lg border transition';

export default function Paginacion({ pagina, totalPaginas, alCambiar }) {
    if (totalPaginas <= 1) {
        return null;
    }

    const numeros = Array.from({ length: totalPaginas }, (_, indice) => indice + 1);

    return (
        <nav className="flex flex-wrap items-center justify-center gap-2 mt-6" aria-label="Paginacion">
            <button
                type="button"
                disabled={pagina === 1}
                onClick={() => alCambiar(pagina - 1)}
                className={`${claseBase} bg-white border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40`}
            >
                Anterior
            </button>

            {numeros.map((numero) => (
                <button
                    key={numero}
                    type="button"
                    onClick={() => alCambiar(numero)}
                    aria-current={numero === pagina ? 'page' : undefined}
                    className={`${claseBase} ${
                        numero === pagina
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                    }`}
                >
                    {numero}
                </button>
            ))}

            <button
                type="button"
                disabled={pagina === totalPaginas}
                onClick={() => alCambiar(pagina + 1)}
                className={`${claseBase} bg-white border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40`}
            >
                Siguiente
            </button>
        </nav>
    );
}