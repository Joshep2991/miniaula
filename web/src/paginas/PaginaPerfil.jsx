import { useEffect, useState } from 'react';
import { useAutenticacion } from '../hooks/useAutenticacion.js';
import { obtenerPerfil, actualizarPerfil } from '../servicios/autenticacion.servicio.js';
import { obtenerMensajeError } from '../utilidades/errores.js';

export default function PaginaPerfil() {
    const { usuario, actualizarUsuario } = useAutenticacion();
    const [formulario, setFormulario] = useState({ nombre: '', email: '' });
    const [fechaCreacion, setFechaCreacion] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [errorCarga, setErrorCarga] = useState('');
    const [errorFormulario, setErrorFormulario] = useState('');
    const [exito, setExito] = useState('');
    const [reintento, setReintento] = useState(0);

    useEffect(() => {
        let activo = true;

        const cargarPerfil = async () => {
            setCargando(true);
            setErrorCarga('');
            try {
                const { usuario: perfil } = await obtenerPerfil();
                if (!activo) return;
                setFormulario({ nombre: perfil.nombre, email: perfil.email });
                setFechaCreacion(perfil.creadoEn);
            } catch (error) {
                if (activo) {
                    setErrorCarga(obtenerMensajeError(error, 'No se pudo cargar tu perfil'));
                }
            } finally {
                if (activo) setCargando(false);
            }
        };

        cargarPerfil();

        return () => {
            activo = false;
        };
    }, [reintento]);

    const manejarCambio = (e) => {
        setFormulario({ ...formulario, [e.target.name]: e.target.value });
        setExito('');
    };

    const validarFormulario = () => {
        if (formulario.nombre.trim().length < 2) {
            setErrorFormulario('El nombre debe tener al menos 2 caracteres');
            return false;
        }
        if (!formulario.email.includes('@')) {
            setErrorFormulario('Ingresa un correo electronico valido');
            return false;
        }
        return true;
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setErrorFormulario('');
        setExito('');

        if (!validarFormulario()) return;

        setGuardando(true);
        try {
            const respuesta = await actualizarPerfil({
                nombre: formulario.nombre.trim(),
                email: formulario.email.trim()
            });
            actualizarUsuario(respuesta.usuario);
            setExito(respuesta.mensaje);
        } catch (error) {
            setErrorFormulario(obtenerMensajeError(error, 'No se pudo actualizar el perfil'));
        } finally {
            setGuardando(false);
        }
    };

    if (cargando) {
        return <p className="text-center text-slate-600">Cargando perfil...</p>;
    }

    if (errorCarga) {
        return (
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6 text-center">
                <p className="text-red-700 mb-4">{errorCarga}</p>
                <button
                    type="button"
                    onClick={() => setReintento(reintento + 1)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition"
                >
                    Reintentar
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6">
            <h1 className="text-2xl font-bold text-slate-800 mb-1">Mi perfil</h1>
            <p className="text-sm text-slate-500 mb-6">
                <span className="capitalize">{usuario.rol}</span>
                {fechaCreacion && ` - miembro desde ${new Date(fechaCreacion).toLocaleDateString('es-BO')}`}
            </p>

            {errorFormulario && (
                <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                    {errorFormulario}
                </div>
            )}

            {exito && (
                <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm">
                    {exito}
                </div>
            )}

            <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
                <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-slate-700 mb-1">
                        Nombre completo
                    </label>
                    <input
                        id="nombre"
                        type="text"
                        name="nombre"
                        value={formulario.nombre}
                        onChange={manejarCambio}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                </div>

                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                        Correo electronico
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={formulario.email}
                        onChange={manejarCambio}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                </div>

                <button
                    type="submit"
                    disabled={guardando}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 rounded-lg transition"
                >
                    {guardando ? 'Guardando...' : 'Guardar cambios'}
                </button>
            </form>
        </div>
    );
}