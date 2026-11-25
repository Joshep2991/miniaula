import { useState } from 'react';
import { registrarIntentoCuestionario } from '../servicios/aprendizaje.servicio.js';
import { obtenerMensajeError } from '../utilidades/errores.js';
import EstadoVista from './EstadoVista.jsx';
import Alerta from './Alerta.jsx';

const MAX_INTENTOS = 3;

export default function VistaCuestionario({
    leccion,
    progreso,
    resultadoIntento,
    siguiente,
    guardandoAula,
    alGuardarResultado,
    alIrSiguiente
}) {
    const [respuestas, setRespuestas] = useState({});
    const [enviando, setEnviando] = useState(false);
    const [alerta, setAlerta] = useState(null);

    const preguntas = leccion.preguntas ?? [];
    const notaMinima = leccion.notaMinima ?? 70;
    const intentosUsados = resultadoIntento?.intentosUsados ?? progreso.intentos ?? 0;
    const intentosRestantes = resultadoIntento?.intentosRestantes ?? Math.max(0, MAX_INTENTOS - intentosUsados);
    const mejorNota = resultadoIntento?.mejorNota ?? progreso.mejorNota ?? 0;
    const estaCompletada = Boolean(resultadoIntento?.completada || progreso.completada);
    const intentosAgotados = intentosUsados >= MAX_INTENTOS;
    const intentoActual = Math.min(intentosUsados + 1, MAX_INTENTOS);
    const puedeIrSiguiente = estaCompletada && siguiente && siguiente.estado !== 'bloqueada';

    const seleccionarOpcion = (preguntaId, indice) => {
        setRespuestas((anterior) => ({
            ...anterior,
            [preguntaId]: indice
        }));
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        if (enviando || intentosAgotados || guardandoAula) {
            return;
        }

        setAlerta(null);

        const faltanRespuestas = preguntas.some(
            (pregunta) => respuestas[pregunta.id] === undefined
        );

        if (faltanRespuestas) {
            setAlerta({
                tipo: 'error',
                texto: 'Debes responder todas las preguntas antes de enviar el intento'
            });
            return;
        }

        const listaRespuestas = preguntas.map((pregunta) => ({
            preguntaId: pregunta.id,
            indiceSeleccionado: respuestas[pregunta.id]
        }));

        setEnviando(true);
        try {
            const resultado = await registrarIntentoCuestionario(leccion.id, listaRespuestas);
            alGuardarResultado(leccion.id, resultado);
        } catch (error) {
            setAlerta({
                tipo: 'error',
                texto: obtenerMensajeError(error, 'No se pudo registrar el intento del cuestionario')
            });
        } finally {
            setEnviando(false);
        }
    };

    return (
        <EstadoVista
            vacio={preguntas.length === 0}
            mensajeVacio="Este cuestionario no tiene preguntas configuradas"
        >
            <div className="space-y-5">
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm text-slate-700 flex flex-wrap gap-x-4 gap-y-1">
                    <span className="font-semibold">
                        {intentosAgotados
                            ? `Intentos agotados (${MAX_INTENTOS} de ${MAX_INTENTOS})`
                            : `Intento ${intentoActual} de ${MAX_INTENTOS}`}
                    </span>
                    <span>{preguntas.length} preguntas</span>
                    <span>Nota minima: {notaMinima}/100</span>
                </div>

                <Alerta alerta={alerta} alCerrar={() => setAlerta(null)} />

                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px] gap-6 items-start">
                    <form onSubmit={manejarEnvio} className="space-y-4">
                        {preguntas.map((pregunta, indicePregunta) => (
                            <div
                                key={pregunta.id}
                                className="border border-slate-200 rounded-lg p-4 space-y-3"
                            >
                                <p className="font-semibold text-slate-800 break-words">
                                    {indicePregunta + 1}. {pregunta.enunciado}
                                </p>

                                <div className="space-y-2">
                                    {pregunta.opciones.map((opcion, indiceOpcion) => (
                                        <label
                                            key={indiceOpcion}
                                            className={`flex items-start gap-2 p-2 rounded border ${
                                                respuestas[pregunta.id] === indiceOpcion
                                                    ? 'bg-blue-50 border-blue-400'
                                                    : 'border-slate-200'
                                            } ${
                                                intentosAgotados || enviando
                                                    ? 'opacity-70 cursor-not-allowed'
                                                    : 'cursor-pointer hover:bg-slate-50'
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name={`pregunta-${pregunta.id}`}
                                                checked={respuestas[pregunta.id] === indiceOpcion}
                                                disabled={intentosAgotados || enviando}
                                                onChange={() => seleccionarOpcion(pregunta.id, indiceOpcion)}
                                                className="mt-1"
                                            />
                                            <span className="text-sm text-slate-700 break-words">
                                                {opcion}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {intentosAgotados ? (
                            <div
                                className={`rounded-lg border p-3 text-sm font-medium ${
                                    estaCompletada
                                        ? 'bg-green-50 border-green-200 text-green-700'
                                        : 'bg-amber-50 border-amber-200 text-amber-800'
                                }`}
                            >
                                {estaCompletada
                                    ? 'Ya utilizaste los 3 intentos permitidos. El cuestionario esta aprobado y puedes avanzar a la siguiente leccion.'
                                    : 'Ya utilizaste los 3 intentos permitidos para este cuestionario. No puedes enviar nuevos intentos.'}
                            </div>
                        ) : (
                            <button
                                type="submit"
                                disabled={enviando || guardandoAula}
                                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-5 py-3 rounded-lg transition"
                            >
                                {enviando ? 'Enviando intento...' : 'Enviar respuestas'}
                            </button>
                        )}
                    </form>

                    <aside className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
                        <h3 className="text-base font-bold text-slate-800">
                            Resultado
                        </h3>

                        {resultadoIntento ? (
                            <div className="space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-2xl font-bold text-slate-800">
                                        {resultadoIntento.notaObtenida}/100
                                    </span>

                                    <span
                                        className={`text-xs font-semibold px-2 py-1 rounded ${
                                            resultadoIntento.aprobado
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-red-100 text-red-700'
                                        }`}
                                    >
                                        {resultadoIntento.aprobado ? 'Aprobado' : 'Reprobado'}
                                    </span>
                                </div>

                                {estaCompletada && !resultadoIntento.aprobado && (
                                    <p className="text-xs text-green-700 bg-green-50 border border-green-200 rounded p-2">
                                        Ya aprobaste este cuestionario en un intento anterior.
                                    </p>
                                )}
                            </div>
                        ) : (
                            <p className="text-sm text-slate-600">
                                {intentosUsados > 0
                                    ? 'Resumen de tus intentos anteriores en este cuestionario.'
                                    : 'Responde todas las preguntas para ver tu calificacion.'}
                            </p>
                        )}

                        <div className="space-y-2 border-t border-slate-200 pt-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-slate-600">Estado:</span>
                                <span
                                    className={`font-semibold ${
                                        estaCompletada ? 'text-green-700' : 'text-slate-700'
                                    }`}
                                >
                                    {estaCompletada ? 'Aprobado' : 'Pendiente'}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-slate-600">Mejor nota:</span>
                                <span className="font-semibold text-slate-800">
                                    {mejorNota}/100
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-slate-600">Intentos usados:</span>
                                <span className="font-semibold text-slate-800">
                                    {intentosUsados}/{MAX_INTENTOS}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-slate-600">Intentos restantes:</span>
                                <span className="font-semibold text-slate-800">
                                    {intentosRestantes}
                                </span>
                            </div>
                        </div>

                        {puedeIrSiguiente && (
                            <button
                                type="button"
                                onClick={() => alIrSiguiente(siguiente.id)}
                                disabled={guardandoAula || enviando}
                                className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold px-4 py-2 rounded-lg transition"
                            >
                                Siguiente leccion &rarr;
                            </button>
                        )}
                    </aside>
                </div>
            </div>
        </EstadoVista>
    );
}