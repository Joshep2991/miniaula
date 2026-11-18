import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePeticion } from '../hooks/usePeticion.js';
import {
    obtenerLecciones,
    crearLeccion,
    actualizarLeccion,
    eliminarLeccion,
    reordenarLecciones
} from '../servicios/lecciones.servicio.js';
import { obtenerMensajeError } from '../utilidades/errores.js';
import EstadoVista from './EstadoVista.jsx';
import Alerta from './Alerta.jsx';
import FormularioLeccion from './FormularioLeccion.jsx';

const ETIQUETAS_TIPO = {
    contenido: { texto: 'Contenido', clase: 'bg-green-100 text-green-800' },
    cuestionario: { texto: 'Cuestionario', clase: 'bg-purple-100 text-purple-800' }
};

const BASE_BOTON = 'inline-block px-2 py-1 rounded border text-xs font-medium transition disabled:opacity-40';
const BOTON_NEUTRO = `${BASE_BOTON} bg-white border-slate-300 text-slate-700 hover:bg-slate-100`;
const BOTON_ACCION = `${BASE_BOTON} bg-blue-50 border-blue-600 text-blue-700 hover:bg-blue-100`;
const BOTON_PELIGRO = `${BASE_BOTON} bg-white border-red-300 text-red-600 hover:bg-red-50`;
const BOTON_PELIGRO_SOLIDO = `${BASE_BOTON} bg-red-600 border-red-600 text-white hover:bg-red-700`;

const textoPreguntas = (total) => `${total} ${total === 1 ? 'pregunta' : 'preguntas'}`;

export default function PanelLecciones({ cursoId }) {
    const { datos: lecciones, cargando, error, recargar } = usePeticion(obtenerLecciones, cursoId);
    const [alerta, setAlerta] = useState(null);
    const [ocupado, setOcupado] = useState(false);
    const [formulario, setFormulario] = useState(null);
    const [leccionPorEliminar, setLeccionPorEliminar] = useState(null);

    const ejecutar = async (accion, mensajeExito, mensajeError) => {
        setAlerta(null);
        setOcupado(true);
        try {
            await accion();
            setAlerta({ tipo: 'exito', texto: mensajeExito });
            recargar();
            return true;
        } catch (err) {
            setAlerta({ tipo: 'error', texto: obtenerMensajeError(err, mensajeError) });
            return false;
        } finally {
            setOcupado(false);
        }
    };

    const guardarLeccion = async (datos) => {
        const editando = Boolean(formulario.leccion);
        const guardada = await ejecutar(
            () => (editando
                ? actualizarLeccion(formulario.leccion.id, datos)
                : crearLeccion(cursoId, datos)),
            editando ? 'Leccion actualizada' : 'Leccion creada',
            'No se pudo guardar la leccion'
        );

        if (guardada) {
            setFormulario(null);
        }
    };

    const mover = (indice, direccion) => {
        const ids = lecciones.map((leccion) => leccion.id);
        const destino = indice + direccion;
        [ids[indice], ids[destino]] = [ids[destino], ids[indice]];

        return ejecutar(
            () => reordenarLecciones(cursoId, ids),
            'Orden actualizado',
            'No se pudo cambiar el orden'
        );
    };

    const eliminar = async (leccion) => {
        await ejecutar(
            () => eliminarLeccion(leccion.id),
            `Leccion "${leccion.titulo}" eliminada`,
            'No se pudo eliminar la leccion'
        );
        setLeccionPorEliminar(null);
    };

    return (
        <section className="bg-white rounded-xl shadow-md p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h2 className="text-lg font-bold text-slate-800">
                    Lecciones{lecciones ? ` (${lecciones.length})` : ''}
                </h2>
                {!formulario && (
                    <button
                        type="button"
                        onClick={() => setFormulario({ leccion: null })}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-2 rounded-lg text-sm transition"
                    >
                        Agregar leccion
                    </button>
                )}
            </div>

            <Alerta alerta={alerta} alCerrar={() => setAlerta(null)} />

            {formulario && (
                <FormularioLeccion
                    key={formulario.leccion?.id ?? 'nueva'}
                    leccion={formulario.leccion}
                    guardando={ocupado}
                    alEnviar={guardarLeccion}
                    alCancelar={() => setFormulario(null)}
                />
            )}

            <EstadoVista
                cargando={cargando}
                error={error}
                vacio={Boolean(lecciones) && lecciones.length === 0}
                mensajeVacio="Este curso todavia no tiene lecciones"
                alReintentar={recargar}
            >
                {lecciones && (
                    <ol className="space-y-3">
                        {lecciones.map((leccion, indice) => {
                            const etiqueta = ETIQUETAS_TIPO[leccion.tipo];

                            return (
                                <li key={leccion.id} className="border border-slate-200 rounded-lg p-3">
                                    <div className="flex items-start gap-3">
                                        <span className="shrink-0 w-7 h-7 flex items-center justify-center rounded-full bg-white border border-blue-100 text-blue-600 text-sm font-bold">
                                            {indice + 1}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-slate-800 break-words">
                                                {leccion.titulo}
                                            </p>
                                            <div className="flex flex-wrap items-center gap-2 mt-1">
                                                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${etiqueta.clase}`}>
                                                    {etiqueta.texto}
                                                </span>
                                                {leccion.tipo === 'cuestionario' && (
                                                    <span className="text-xs text-slate-500">
                                                        Nota minima {leccion.notaMinima} - {textoPreguntas(leccion.preguntas?.length ?? 0)}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {leccionPorEliminar === leccion.id ? (
                                        <div className="flex flex-wrap items-center gap-2 mt-3">
                                            <span className="text-sm text-slate-700">¿Eliminar esta leccion?</span>
                                            <button
                                                type="button"
                                                disabled={ocupado}
                                                onClick={() => eliminar(leccion)}
                                                className={BOTON_PELIGRO_SOLIDO}
                                            >
                                                Si, eliminar
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setLeccionPorEliminar(null)}
                                                className={BOTON_NEUTRO}
                                            >
                                                Cancelar
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-wrap gap-2 mt-3">
                                            <button
                                                type="button"
                                                disabled={ocupado || indice === 0}
                                                onClick={() => mover(indice, -1)}
                                                className={BOTON_NEUTRO}
                                            >
                                                &uarr; Subir
                                            </button>
                                            <button
                                                type="button"
                                                disabled={ocupado || indice === lecciones.length - 1}
                                                onClick={() => mover(indice, 1)}
                                                className={BOTON_NEUTRO}
                                            >
                                                &darr; Bajar
                                            </button>
                                            <button
                                                type="button"
                                                disabled={ocupado}
                                                onClick={() => setFormulario({ leccion })}
                                                className={BOTON_NEUTRO}
                                            >
                                                Editar
                                            </button>
                                            {leccion.tipo === 'cuestionario' && (
                                                <Link
                                                    to={`/instructor/cursos/${cursoId}/lecciones/${leccion.id}/preguntas`}
                                                    className={BOTON_ACCION}
                                                >
                                                    Preguntas
                                                </Link>
                                            )}
                                            <button
                                                type="button"
                                                disabled={ocupado}
                                                onClick={() => setLeccionPorEliminar(leccion.id)}
                                                className={BOTON_PELIGRO}
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                )}
            </EstadoVista>
        </section>
    );
}