const CLASES_POR_TIPO = {
    error: 'bg-red-50 border-red-200 text-red-700',
    exito: 'bg-green-50 border-green-200 text-green-700'
};

export default function Alerta({ alerta, alCerrar }) {
    if (!alerta) {
        return null;
    }

    return (
        <div
            role="alert"
            className={`mb-4 p-3 rounded-lg border text-sm flex items-start justify-between gap-3 ${CLASES_POR_TIPO[alerta.tipo]}`}
        >
            <span>{alerta.texto}</span>
            <button
                type="button"
                onClick={alCerrar}
                aria-label="Cerrar aviso"
                className="font-bold leading-none"
            >
                &times;
            </button>
        </div>
    );
}