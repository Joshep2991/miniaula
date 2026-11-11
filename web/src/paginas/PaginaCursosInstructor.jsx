import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePeticion } from '../hooks/usePeticion.js';
import {
    obtenerCursosInstructor,
    cambiarEstadoCurso,
    eliminarCurso
} from '../servicios/cursos.servicio.js';
import { obtenerMensajeError } from '../utilidades/errores.js';
import EstadoVista from '../componentes/EstadoVista.jsx';
import Alerta from '../componentes/Alerta.jsx';
import TarjetaCursoInstructor from '../componentes/TarjetaCursoInstructor.jsx';

const textoCursos = (total) => `${total} ${total === 1 ? 'curso' : 'cursos'}`;

export default function PaginaCursosInstructor() {
    const { datos, cargando, error, recargar } = usePeticion(obtenerCursosInstructor);
    const [alerta, setAlerta] = useState(null);
    const [cursoOcupado, setCursoOcupado] = useState(null);
    const [cursoPorEliminar, setCursoPorEliminar] = useState(null);

    const ejecutarAccion = async (curso, accion, mensajeExito, mensajeError) => {
        setAlerta(null);
        setCursoOcupado(curso.id);
        try {
            await accion();
            setAlerta({ tipo: 'exito', texto: mensajeExito });
            recargar();
        } catch (err) {
            setAlerta({ tipo: 'error', texto: obtenerMensajeError(err, mensajeError) });
        } finally {
            setCursoOcupado(null);
            setCursoPorEliminar(null);
        }
    };

    const cambiarEstado = (curso, estado) => ejecutarAccion(
        curso,
        () => cambiarEstadoCurso(curso.id, estado),
        `Curso "${curso.titulo}" ${estado === 'publicado' ? 'publicado' : 'archivado'}`,
        'No se pudo cambiar el estado del curso'
    );

    const eliminar = (curso) => ejecutarAccion(
        curso,
        () => eliminarCurso(curso.id),
        `Curso "${curso.titulo}" eliminado`,
        'No se pudo eliminar el curso'
    );

    return (
        <section>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Mis cursos</h1>
                    {datos && (
                        <p className="text-sm text-slate-500">{textoCursos(datos.datos.length)}</p>
                    )}
                </div>
                <Link
                    to="/instructor/cursos/nuevo"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition"
                >
                    Crear curso
                </Link>
            </div>

            <Alerta alerta={alerta} alCerrar={() => setAlerta(null)} />

            <EstadoVista
                cargando={cargando}
                error={error}
                vacio={Boolean(datos) && datos.datos.length === 0}
                mensajeVacio="Todavia no creaste ningun curso"
                alReintentar={recargar}
            >
                {datos && (
                    <div className="space-y-4">
                        {datos.datos.map((curso) => (
                            <TarjetaCursoInstructor
                                key={curso.id}
                                curso={curso}
                                ocupado={cursoOcupado === curso.id}
                                confirmandoEliminar={cursoPorEliminar === curso.id}
                                alCambiarEstado={(estado) => cambiarEstado(curso, estado)}
                                alPedirEliminar={() => setCursoPorEliminar(curso.id)}
                                alCancelarEliminar={() => setCursoPorEliminar(null)}
                                alConfirmarEliminar={() => eliminar(curso)}
                            />
                        ))}
                    </div>
                )}
            </EstadoVista>
        </section>
    );
}