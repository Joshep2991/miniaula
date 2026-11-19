import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePeticion } from '../hooks/usePeticion.js';
import { obtenerLeccionesCurso, crearPregunta, actualizarPregunta, eliminarPregunta } from '../servicios/preguntas.servicio.js';
import { obtenerMensajeError } from '../utilidades/errores.js';
import EstadoVista from '../componentes/EstadoVista.jsx';
import Alerta from '../componentes/Alerta.jsx';

export default function PaginaEditorPreguntas() {
    const { cursoId, leccionId } = useParams();
    const navigate = useNavigate();
    const { datos: lecciones, cargando, error, recargar } = usePeticion(obtenerLeccionesCurso, cursoId);

    const [enunciado, setEnunciado] = useState('');
    const [opciones, setOpciones] = useState(['', '']);
    const [indiceCorrecto, setIndiceCorrecto] = useState(0);
    const [idEditando, setIdEditando] = useState(null);
    const [idConfirmar, setIdConfirmar] = useState(null);
    const [errores, setErrores] = useState({});
    const [alerta, setAlerta] = useState(null);
    const [guardando, setGuardando] = useState(false);

    const leccionActual = Array.isArray(lecciones)
        ? lecciones.find((l) => l.id === Number(leccionId))
        : null;
    const preguntas = leccionActual?.preguntas || [];

    const validar = () => {
        const nuevosErrores = {};
        const textoEnunciado = enunciado.trim();

        if (textoEnunciado.length < 5 || textoEnunciado.length > 500) {
            nuevosErrores.enunciado = 'El enunciado debe tener entre 5 y 500 caracteres';
        }

        const erroresOpciones = {};
        let opcionesValidas = 0;
        opciones.forEach((op, idx) => {
            const texto = op.trim();
            if (texto.length === 0) {
                erroresOpciones[idx] = 'La opcion es obligatoria';
            } else if (texto.length > 200) {
                erroresOpciones[idx] = 'La opcion no puede superar los 200 caracteres';
            } else {
                opcionesValidas++;
            }
        });

        if (Object.keys(erroresOpciones).length > 0) {
            nuevosErrores.opciones = erroresOpciones;
        }
        if (opcionesValidas < 2) {
            nuevosErrores.generalOpciones = 'Debes ingresar al menos 2 opciones validas';
        }

        const idx = Number(indiceCorrecto);
        if (idx < 0 || idx >= opciones.length || !opciones[idx]?.trim()) {
            nuevosErrores.indiceCorrecto = 'La respuesta correcta debe ser una opcion con texto';
        }

        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const limpiarFormulario = () => {
        setEnunciado('');
        setOpciones(['', '']);
        setIndiceCorrecto(0);
        setIdEditando(null);
        setErrores({});
    };

    const cambiarOpcion = (idx, valor) => {
        const copia = [...opciones];
        copia[idx] = valor;
        setOpciones(copia);
    };

    const agregarOpcion = () => {
        setOpciones([...opciones, '']);
    };

    const quitarOpcion = (idx) => {
        if (opciones.length <= 2) return;
        const copia = opciones.filter((_, i) => i !== idx);
        setOpciones(copia);
        if (indiceCorrecto >= copia.length) {
            setIndiceCorrecto(copia.length - 1);
        }
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setAlerta(null);
        if (!validar()) return;

        const payload = {
            enunciado: enunciado.trim(),
            opciones: opciones.map((o) => o.trim()),
            indiceCorrecto: Number(indiceCorrecto)
        };

        try {
            setGuardando(true);
            if (idEditando) {
                await actualizarPregunta(idEditando, payload);
            } else {
                await crearPregunta(leccionId, payload);
            }
            limpiarFormulario();
            recargar();
        } catch (err) {
            setAlerta({ tipo: 'error', texto: obtenerMensajeError(err, 'Error al guardar la pregunta') });
        } finally {
            setGuardando(false);
        }
    };

    const prepararEdicion = (p) => {
        setIdEditando(p.id);
        setEnunciado(p.enunciado);
        setOpciones([...p.opciones]);
        setIndiceCorrecto(p.indiceCorrecto);
        setErrores({});
        setAlerta(null);
    };

    const confirmarEliminacion = async (id) => {
        setAlerta(null);
        try {
            await eliminarPregunta(id);
            setIdConfirmar(null);
            if (idEditando === id) limpiarFormulario();
            recargar();
        } catch (err) {
            setAlerta({ tipo: 'error', texto: obtenerMensajeError(err, 'Error al eliminar la pregunta') });
        }
    };

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <button
                onClick={() => navigate(`/instructor/cursos/${cursoId}/editar`)}
                className="text-blue-600 underline mb-4"
            >
                &larr; Volver al curso
            </button>

            <h1 className="text-2xl font-bold mb-4">
                Editor de Preguntas {leccionActual ? `- ${leccionActual.titulo}` : ''}
            </h1>

            <Alerta alerta={alerta} alCerrar={() => setAlerta(null)} />

            <EstadoVista cargando={cargando} error={error} alReintentar={recargar}>
                <div className="border p-4 mb-6 bg-gray-50">
                    <h2 className="font-bold mb-3">
                        {idEditando ? 'Editar Pregunta' : 'Nueva Pregunta'}
                    </h2>

                    <form onSubmit={manejarEnvio} noValidate className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Enunciado</label>
                            <input
                                type="text"
                                className="w-full border p-2 bg-white"
                                value={enunciado}
                                onChange={(e) => setEnunciado(e.target.value)}
                            />
                            {errores.enunciado && (
                                <p className="text-red-600 text-sm mt-1">{errores.enunciado}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium">Opciones</label>
                            {opciones.map((op, idx) => (
                                <div key={idx}>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            className="flex-1 border p-2 bg-white"
                                            placeholder={`Opcion ${idx + 1}`}
                                            value={op}
                                            onChange={(e) => cambiarOpcion(idx, e.target.value)}
                                        />
                                        {opciones.length > 2 && (
                                            <button
                                                type="button"
                                                onClick={() => quitarOpcion(idx)}
                                                className="text-red-600 underline px-2"
                                            >
                                                Quitar
                                            </button>
                                        )}
                                    </div>
                                    {errores.opciones?.[idx] && (
                                        <p className="text-red-600 text-sm mt-1">{errores.opciones[idx]}</p>
                                    )}
                                </div>
                            ))}
                            {errores.generalOpciones && (
                                <p className="text-red-600 text-sm">{errores.generalOpciones}</p>
                            )}
                            <button
                                type="button"
                                onClick={agregarOpcion}
                                className="text-blue-600 underline text-sm"
                            >
                                + Agregar opcion
                            </button>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Respuesta correcta</label>
                            <select
                                className="border p-2 bg-white"
                                value={indiceCorrecto}
                                onChange={(e) => setIndiceCorrecto(Number(e.target.value))}
                            >
                                {opciones.map((_, idx) => (
                                    <option key={idx} value={idx}>Opcion {idx + 1}</option>
                                ))}
                            </select>
                            {errores.indiceCorrecto && (
                                <p className="text-red-600 text-sm mt-1">{errores.indiceCorrecto}</p>
                            )}
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={guardando}
                                className="bg-blue-600 text-white px-4 py-2 disabled:opacity-50"
                            >
                                {guardando ? 'Guardando...' : (idEditando ? 'Guardar cambios' : 'Agregar pregunta')}
                            </button>
                            {idEditando && (
                                <button
                                    type="button"
                                    onClick={limpiarFormulario}
                                    className="text-gray-600 underline"
                                >
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div>
                    <h2 className="text-xl font-bold mb-3">Preguntas ({preguntas.length})</h2>
                    {preguntas.length === 0 ? (
                        <p className="text-gray-600">No hay preguntas registradas.</p>
                    ) : (
                        <div className="space-y-3">
                            {preguntas.map((p, i) => (
                                <div key={p.id} className="border p-4">
                                    <p className="font-bold mb-2">{i + 1}. {p.enunciado}</p>
                                    <ul className="list-decimal ml-6 mb-3">
                                        {p.opciones.map((opt, idx) => (
                                            <li key={idx} className={idx === p.indiceCorrecto ? 'text-green-700 font-bold' : ''}>
                                                {opt} {idx === p.indiceCorrecto && '(Correcta)'}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="flex gap-4">
                                        <button
                                            onClick={() => prepararEdicion(p)}
                                            className="text-blue-600 underline"
                                        >
                                            Editar
                                        </button>
                                        {idConfirmar === p.id ? (
                                            <>
                                                <button
                                                    onClick={() => confirmarEliminacion(p.id)}
                                                    className="text-red-600 font-bold underline"
                                                >
                                                    Si, eliminar
                                                </button>
                                                <button
                                                    onClick={() => setIdConfirmar(null)}
                                                    className="text-gray-600 underline"
                                                >
                                                    Cancelar
                                                </button>
                                            </>
                                        ) : (
                                            <button
                                                onClick={() => setIdConfirmar(p.id)}
                                                className="text-red-600 underline"
                                            >
                                                Eliminar
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </EstadoVista>
        </div>
    );
}