import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { obtenerLeccionesCurso, crearPregunta, actualizarPregunta, eliminarPregunta } from '../servicios/preguntas.servicio.js';

export default function PaginaEditorPreguntas() {
    const { cursoId, leccionId } = useParams();
    const navigate = useNavigate();
    
    const [preguntas, setPreguntas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [modoEdicion, setModoEdicion] = useState(false);
    const [idEditando, setIdEditando] = useState(null);

    const [formulario, setFormulario] = useState({
        enunciado: '',
        opcion0: '', opcion1: '', opcion2: '', opcion3: '',
        indiceCorrecto: 0
    });

    const cargarDatos = async () => {
        try {
            setCargando(true);
            const lecciones = await obtenerLeccionesCurso(cursoId);
            const leccionActual = lecciones.find(l => l.id === Number(leccionId));
            if (leccionActual && leccionActual.preguntas) {
                setPreguntas(leccionActual.preguntas);
            }
        } catch (error) {
            alert('Error al cargar las preguntas');
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const manejarEnvio = async (e) => {
        e.preventDefault();
        
        const opcionesFijas = [formulario.opcion0, formulario.opcion1, formulario.opcion2, formulario.opcion3];
        const opcionesValidas = opcionesFijas.filter(op => op.trim() !== '');
        
        if (opcionesValidas.length < 2) return alert('Debes llenar al menos 2 opciones');
        if (formulario.indiceCorrecto >= opcionesValidas.length) return alert('La respuesta correcta seleccionada esta vacia');

        const datosApi = {
            enunciado: formulario.enunciado,
            opciones: opcionesValidas,
            indiceCorrecto: Number(formulario.indiceCorrecto)
        };

        try {
            if (modoEdicion) {
                await actualizarPregunta(idEditando, datosApi);
            } else {
                await crearPregunta(leccionId, datosApi);
            }
            setFormulario({ enunciado: '', opcion0: '', opcion1: '', opcion2: '', opcion3: '', indiceCorrecto: 0 });
            setModoEdicion(false);
            setIdEditando(null);
            cargarDatos();
        } catch (error) {
            alert('Error al guardar la pregunta');
        }
    };

    const prepararEdicion = (p) => {
        setModoEdicion(true);
        setIdEditando(p.id);
        setFormulario({
            enunciado: p.enunciado,
            opcion0: p.opciones[0] || '',
            opcion1: p.opciones[1] || '',
            opcion2: p.opciones[2] || '',
            opcion3: p.opciones[3] || '',
            indiceCorrecto: p.indiceCorrecto
        });
    };

    const borrar = async (id) => {
        if (!confirm('¿Seguro que deseas eliminar esta pregunta?')) return;
        try {
            await eliminarPregunta(id);
            cargarDatos();
        } catch (error) {
            alert('Error al eliminar');
        }
    };

    if (cargando) return <div className="p-4">Cargando...</div>;

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <button onClick={() => navigate(`/instructor/cursos/${cursoId}/editar`)} className="text-blue-600 underline mb-4">
                &larr; Volver al temario
            </button>
            
            <h1 className="text-2xl font-bold mb-6">Editor de Preguntas (Cuestionario)</h1>
            
            <div className="border p-4 mb-8 bg-gray-50">
                <h2 className="font-bold mb-4">{modoEdicion ? 'Editar Pregunta' : 'Crear Nueva Pregunta'}</h2>
                <form onSubmit={manejarEnvio} className="space-y-3">
                    <input className="w-full border p-2" required placeholder="Escribe el enunciado de la pregunta" value={formulario.enunciado} onChange={e => setFormulario({...formulario, enunciado: e.target.value})} />
                    
                    <div className="grid grid-cols-2 gap-2">
                        <input className="border p-2" required placeholder="Opcion 1 (obligatoria)" value={formulario.opcion0} onChange={e => setFormulario({...formulario, opcion0: e.target.value})} />
                        <input className="border p-2" required placeholder="Opcion 2 (obligatoria)" value={formulario.opcion1} onChange={e => setFormulario({...formulario, opcion1: e.target.value})} />
                        <input className="border p-2" placeholder="Opcion 3 (opcional)" value={formulario.opcion2} onChange={e => setFormulario({...formulario, opcion2: e.target.value})} />
                        <input className="border p-2" placeholder="Opcion 4 (opcional)" value={formulario.opcion3} onChange={e => setFormulario({...formulario, opcion3: e.target.value})} />
                    </div>
                    
                    <div className="pt-2">
                        <label className="mr-2 font-medium">¿Cual es la correcta?</label>
                        <select className="border p-2" value={formulario.indiceCorrecto} onChange={e => setFormulario({...formulario, indiceCorrecto: e.target.value})}>
                            <option value={0}>Opcion 1</option>
                            <option value={1}>Opcion 2</option>
                            <option value={2}>Opcion 3</option>
                            <option value={3}>Opcion 4</option>
                        </select>
                    </div>
                    
                    <div className="pt-4">
                        <button type="submit" className="bg-blue-600 text-white px-4 py-2 mr-2">
                            {modoEdicion ? 'Guardar Cambios' : 'Agregar Pregunta'}
                        </button>
                        {modoEdicion && (
                            <button type="button" onClick={() => { setModoEdicion(false); setFormulario({ enunciado: '', opcion0: '', opcion1: '', opcion2: '', opcion3: '', indiceCorrecto: 0 }); }} className="text-gray-600 underline">
                                Cancelar edicion
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div>
                <h2 className="text-xl font-bold mb-4">Preguntas Actuales ({preguntas.length})</h2>
                {preguntas.length === 0 ? <p>No has agregado ninguna pregunta todavia.</p> : (
                    <div className="space-y-4">
                        {preguntas.map((p, i) => (
                            <div key={p.id} className="border p-4">
                                <p className="font-bold mb-2">{i + 1}. {p.enunciado}</p>
                                <ul className="list-decimal ml-6 mb-3">
                                    {p.opciones.map((opt, idx) => (
                                        <li key={idx} className={idx === p.indiceCorrecto ? 'text-green-600 font-bold' : ''}>
                                            {opt} {idx === p.indiceCorrecto && '(Correcta)'}
                                        </li>
                                    ))}
                                </ul>
                                <div>
                                    <button onClick={() => prepararEdicion(p)} className="text-blue-600 underline mr-4">Editar</button>
                                    <button onClick={() => borrar(p.id)} className="text-red-600 underline">Eliminar</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}