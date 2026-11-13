import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CATEGORIAS } from '../utilidades/categorias.js';
import { crearCurso, actualizarCurso, obtenerDetalleCurso } from '../servicios/cursos.servicio.js';
import Alerta from '../componentes/Alerta.jsx';

export default function PaginaEditorCurso() {
    const { id } = useParams();
    const navigate = useNavigate();
    const esModoEdicion = Boolean(id);

    const [formulario, setFormulario] = useState({
        titulo: '',
        descripcion: '',
        categoria: '',
        nivel: 'Basico'
    });
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (esModoEdicion) {
            const cargarCurso = async () => {
                try {
                    setCargando(true);
                    const datos = await obtenerDetalleCurso(id);
                    setFormulario({
                        titulo: datos.titulo,
                        descripcion: datos.descripcion,
                        categoria: datos.categoria,
                        nivel: datos.nivel
                    });
                } catch (err) {
                    setError(err.response?.data?.error?.message || 'Error al cargar el curso');
                } finally {
                    setCargando(false);
                }
            };
            cargarCurso();
        }
    }, [id, esModoEdicion]);

    const manejarCambio = (e) => {
        setFormulario({ ...formulario, [e.target.name]: e.target.value });
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setError(null);
        setCargando(true);

        try {
            if (esModoEdicion) {
                await actualizarCurso(id, formulario);
            } else {
                await crearCurso(formulario);
            }
            navigate('/instructor/cursos');
        } catch (err) {
            setError(err.response?.data?.error?.message || 'Ocurrio un error al guardar el curso');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto py-8 px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <button 
                    onClick={() => navigate('/instructor/cursos')}
                    className="text-blue-600 hover:underline mb-6 font-medium"
                >
                    &larr; Volver a mis cursos
                </button>

                <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 border border-gray-100">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">
                        {esModoEdicion ? 'Editar Curso' : 'Crear Nuevo Curso'}
                    </h1>

                    {error && <Alerta tipo="error" mensaje={error} onClose={() => setError(null)} />}

                    <form onSubmit={manejarEnvio} className="space-y-6">
                        <div>
                            <label htmlFor="titulo" className="block text-sm font-medium text-gray-700 mb-1">Titulo</label>
                            <input
                                type="text"
                                id="titulo"
                                name="titulo"
                                required
                                value={formulario.titulo}
                                onChange={manejarCambio}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-1">Descripcion</label>
                            <textarea
                                id="descripcion"
                                name="descripcion"
                                required
                                rows="4"
                                value={formulario.descripcion}
                                onChange={manejarCambio}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                            ></textarea>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                                <select
                                    id="categoria"
                                    name="categoria"
                                    required
                                    value={formulario.categoria}
                                    onChange={manejarCambio}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                                >
                                    <option value="">Selecciona una categoria</option>
                                    {CATEGORIAS.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label htmlFor="nivel" className="block text-sm font-medium text-gray-700 mb-1">Nivel</label>
                                <select
                                    id="nivel"
                                    name="nivel"
                                    required
                                    value={formulario.nivel}
                                    onChange={manejarCambio}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                                >
                                    <option value="Basico">Basico</option>
                                    <option value="Intermedio">Intermedio</option>
                                    <option value="Avanzado">Avanzado</option>
                                </select>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100 flex justify-end">
                            <button
                                type="submit"
                                disabled={cargando}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition-colors disabled:opacity-50"
                            >
                                {cargando ? 'Guardando...' : (esModoEdicion ? 'Actualizar Curso' : 'Crear Curso')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 h-full flex flex-col justify-center items-center text-center">
                    <p className="text-gray-500 text-sm">
                        La gestion de lecciones estara disponible en este panel en el Commit 19.
                    </p>
                </div>
            </div>
        </div>
    );
}