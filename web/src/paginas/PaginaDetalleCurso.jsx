import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePeticion } from '../hooks/usePeticion.js';
import { obtenerDetalleCurso, inscribirseEnCurso } from '../servicios/cursos.servicio.js';
import { obtenerMensajeError } from '../utilidades/errores.js';
import EstadoVista from '../componentes/EstadoVista.jsx';
import Alerta from '../componentes/Alerta.jsx';

export default function PaginaDetalleCurso() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { datos: curso, cargando, error, recargar } = usePeticion(obtenerDetalleCurso, id);
    const [inscribiendo, setInscribiendo] = useState(false);
    const [alerta, setAlerta] = useState(null);

    const manejarInscripcion = async () => {
        setAlerta(null);
        setInscribiendo(true);
        try {
            await inscribirseEnCurso(id);
            navigate('/mis-cursos', {
                state: { alerta: { tipo: 'exito', texto: 'Inscripcion realizada con exito' } }
            });
        } catch (err) {
            if (err.response?.status === 409 && err.response?.data?.error?.code === 'YA_INSCRITO') {
                navigate('/mis-cursos', {
                    state: { alerta: { tipo: 'exito', texto: 'Ya estabas inscrito en este curso' } }
                });
                return;
            }
            setAlerta({
                tipo: 'error',
                texto: obtenerMensajeError(err, 'No se pudo completar la inscripcion')
            });
        } finally {
            setInscribiendo(false);
        }
    };

    return (
        <EstadoVista cargando={cargando} error={error} alReintentar={recargar}>
            {curso && (
                <div className="max-w-4xl mx-auto py-8 px-4">
                    <button
                        onClick={() => navigate('/catalogo')}
                        className="text-blue-600 hover:underline mb-6 font-medium"
                    >
                        &larr; Volver al catalogo
                    </button>

                    <Alerta alerta={alerta} alCerrar={() => setAlerta(null)} />

                    <div className="bg-white rounded-lg p-6 sm:p-8 mb-8 border border-gray-200">
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                {curso.categoria}
                            </span>
                            <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                Nivel: {curso.nivel}
                            </span>
                        </div>

                        <h1 className="text-3xl font-bold text-gray-900 mb-4">{curso.titulo}</h1>
                        <p className="text-gray-600 text-lg mb-6">{curso.descripcion}</p>

                        <div className="flex items-center text-sm text-gray-500 mb-6 border-b pb-4">
                            <span className="font-medium mr-2">Instructor:</span>
                            {curso.instructor?.nombre || 'Instructor no asignado'}
                        </div>

                        <button
                            type="button"
                            onClick={manejarInscripcion}
                            disabled={inscribiendo}
                            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded disabled:opacity-50"
                        >
                            {inscribiendo ? 'Inscribiendo...' : 'Inscribirse al curso'}
                        </button>
                    </div>

                    <div className="bg-white rounded-lg p-6 sm:p-8 border border-gray-200">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Temario del curso</h2>

                        {curso.lecciones && curso.lecciones.length > 0 ? (
                            <ul className="space-y-3">
                                {curso.lecciones.map((leccion, index) => (
                                    <li key={leccion.id} className="flex items-center p-4 bg-gray-50 rounded border border-gray-200">
                                        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-white rounded-full text-blue-600 font-bold border border-blue-200 mr-4">
                                            {index + 1}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900 truncate">
                                                {leccion.titulo}
                                            </p>
                                        </div>
                                        <span className={`px-2.5 py-0.5 rounded text-xs font-medium capitalize ${
                                            leccion.tipo === 'cuestionario' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'
                                        }`}>
                                            {leccion.tipo}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500 text-center py-6 bg-gray-50 rounded">
                                Aun no hay lecciones publicadas para este curso.
                            </p>
                        )}
                    </div>
                </div>
            )}
        </EstadoVista>
    );
}