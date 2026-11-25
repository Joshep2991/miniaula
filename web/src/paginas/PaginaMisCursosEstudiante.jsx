import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { usePeticion } from '../hooks/usePeticion.js';
import { obtenerMisCursos } from '../servicios/cursos.servicio.js';
import EstadoVista from '../componentes/EstadoVista.jsx';
import Alerta from '../componentes/Alerta.jsx';

const obtenerTextoBoton = (curso) => {
    if (curso.porcentajeAvance === 100) return 'Repasar';
    if (curso.leccionesCompletadas === 0) return 'Empezar';
    return 'Continuar';
};

export default function PaginaMisCursosEstudiante() {
    const location = useLocation();
    const navigate = useNavigate();
    const { datos, cargando, error, recargar } = usePeticion(obtenerMisCursos);
    const [alerta, setAlerta] = useState(location.state?.alerta || null);

    const cursos = Array.isArray(datos) ? datos : [];

    return (
        <div className="max-w-5xl mx-auto py-8 px-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Mis cursos</h1>

            <Alerta alerta={alerta} alCerrar={() => setAlerta(null)} />

            <EstadoVista
                cargando={cargando}
                error={error}
                vacio={cursos.length === 0}
                mensajeVacio="Aun no estas inscrito en ningun curso."
                alReintentar={recargar}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cursos.map((curso) => (
                        <div key={curso.inscripcionId} className="bg-white border border-gray-200 rounded p-5 flex flex-col justify-between gap-4">
                            <div>
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded">
                                        {curso.categoria}
                                    </span>

                                    <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-2 py-0.5 rounded">
                                        {curso.nivel}
                                    </span>

                                    {curso.estado === 'archivado' && (
                                        <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-0.5 rounded">
                                            Archivado
                                        </span>
                                    )}
                                </div>

                                <h2 className="text-lg font-bold text-gray-900">
                                    {curso.titulo}
                                </h2>

                                <p className="text-sm text-gray-600 mt-1">
                                    Instructor: {curso.instructor?.nombre || 'No asignado'}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-700 mb-2">
                                    {curso.leccionesCompletadas} de {curso.totalLecciones} lecciones - {curso.porcentajeAvance}%
                                </p>

                                <div className="w-full bg-gray-200 rounded h-2 mb-4">
                                    <div
                                        className="bg-blue-600 h-2 rounded"
                                        style={{ width: `${curso.porcentajeAvance}%` }}
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => navigate(`/aula/${curso.id}`)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded"
                                >
                                    {obtenerTextoBoton(curso)}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </EstadoVista>
        </div>
    );
}