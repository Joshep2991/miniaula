import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { usePeticion } from '../hooks/usePeticion.js';
import {
    obtenerCursosInstructor,
    crearCurso,
    actualizarCurso
} from '../servicios/cursos.servicio.js';
import { obtenerMensajeError } from '../utilidades/errores.js';
import EstadoVista from '../componentes/EstadoVista.jsx';
import Alerta from '../componentes/Alerta.jsx';
import FormularioCurso from '../componentes/FormularioCurso.jsx';
import PanelLecciones from '../componentes/PanelLecciones.jsx';

const CURSO_VACIO = { titulo: '', descripcion: '', categoria: '', nivel: 'Basico' };

function EncabezadoEditor({ titulo }) {
    return (
        <>
            <Link to="/instructor/cursos" className="text-blue-600 hover:underline font-medium">
                &larr; Volver a mis cursos
            </Link>
            <h1 className="text-2xl font-bold text-slate-800 mt-3 mb-4">{titulo}</h1>
        </>
    );
}

function CrearCurso() {
    const navegar = useNavigate();
    const [alerta, setAlerta] = useState(null);
    const [guardando, setGuardando] = useState(false);

    const guardar = async (datos) => {
        setAlerta(null);
        setGuardando(true);
        try {
            const { curso } = await crearCurso(datos);
            navegar(`/instructor/cursos/${curso.id}/editar`, { replace: true });
        } catch (error) {
            setAlerta({ tipo: 'error', texto: obtenerMensajeError(error, 'No se pudo crear el curso') });
            setGuardando(false);
        }
    };

    return (
        <section>
            <EncabezadoEditor titulo="Crear curso" />
            <div className="grid gap-6 lg:grid-cols-2">
                <div className="bg-white rounded-xl shadow-md p-6">
                    <Alerta alerta={alerta} alCerrar={() => setAlerta(null)} />
                    <FormularioCurso
                        valoresIniciales={CURSO_VACIO}
                        textoBoton="Crear curso"
                        guardando={guardando}
                        alEnviar={guardar}
                    />
                </div>
                <div className="bg-white rounded-xl shadow-md p-6 flex items-center justify-center text-center text-sm text-slate-500">
                    Guarda el curso para poder agregarle lecciones.
                </div>
            </div>
        </section>
    );
}

function EditarCurso({ cursoId }) {
    const { datos, cargando, error, recargar } = usePeticion(obtenerCursosInstructor);
    const [alerta, setAlerta] = useState(null);
    const [guardando, setGuardando] = useState(false);
    const curso = datos?.datos.find((registro) => registro.id === cursoId);

    const guardar = async (valores) => {
        setAlerta(null);
        setGuardando(true);
        try {
            await actualizarCurso(cursoId, valores);
            setAlerta({ tipo: 'exito', texto: 'Curso actualizado con exito' });
        } catch (err) {
            setAlerta({ tipo: 'error', texto: obtenerMensajeError(err, 'No se pudo actualizar el curso') });
        } finally {
            setGuardando(false);
        }
    };

    return (
        <section>
            <EncabezadoEditor titulo="Editar curso" />
            <EstadoVista
                cargando={cargando}
                error={error}
                vacio={Boolean(datos) && !curso}
                mensajeVacio="No se encontro el curso, o no es tuyo"
                alReintentar={recargar}
            >
                {curso && (
                    <div className="grid gap-6 lg:grid-cols-2">
                        <div className="bg-white rounded-xl shadow-md p-6">
                            <Alerta alerta={alerta} alCerrar={() => setAlerta(null)} />
                            <FormularioCurso
                                key={curso.id}
                                valoresIniciales={{
                                    titulo: curso.titulo,
                                    descripcion: curso.descripcion ?? '',
                                    categoria: curso.categoria,
                                    nivel: curso.nivel
                                }}
                                textoBoton="Guardar cambios"
                                guardando={guardando}
                                alEnviar={guardar}
                            />
                        </div>
                        <PanelLecciones cursoId={cursoId} />
                    </div>
                )}
            </EstadoVista>
        </section>
    );
}

export default function PaginaEditorCurso() {
    const { id } = useParams();

    return id ? <EditarCurso cursoId={Number(id)} /> : <CrearCurso />;
}