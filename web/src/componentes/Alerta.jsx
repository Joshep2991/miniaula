const CLASES_POR_TIPO = {
    error: 'bg-red-50 border-red-200 text-red-700',
    exito: 'bg-green-50 border-green-200 text-green-700'
};

export default function Alerta({ alerta, alCerrar }) {
    if (!alerta) {
        return null;
    }

    const esError = alerta.tipo === 'error';

    return (
        <div
            role={esError ? 'alert' : 'status'}
            className={`w-full mb-4 p-3 rounded-lg border text-sm flex items-start gap-3 ${CLASES_POR_TIPO[alerta.tipo] || 'bg-slate-50 border-slate-200 text-slate-700'}`}
        >
            <div className="shrink-0 mt-0.5">
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="9" />

                    {esError ? (
                        <>
                            <path d="M12 7v6" />
                            <path d="M12 17h.01" />
                        </>
                    ) : (
                        <path d="m8 12 3 3 5-6" />
                    )}
                </svg>
            </div>

            <span className="flex-1 min-w-0 break-words leading-relaxed">
                {alerta.texto}
            </span>

            {alCerrar && (
                <button
                    type="button"
                    onClick={alCerrar}
                    aria-label="Cerrar aviso"
                    className="shrink-0 w-8 h-8 flex items-center justify-center rounded-md font-bold text-lg leading-none hover:bg-black/5 transition"
                >
                    &times;
                </button>
            )}
        </div>
    );
}