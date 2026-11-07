import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registrarUsuario } from '../servicios/autenticacion.servicio.js';

export default function PaginaRegistro() {
    const navegar = useNavigate();
    const [formulario, setFormulario] = useState({
        nombre: '',
        email: '',
        password: '',
        rol: 'estudiante'
    });
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);

    const manejarCambio = (e) => {
        setFormulario({ ...formulario, [e.target.name]: e.target.value });
    };

    const validarFormulario = () => {
        if (formulario.nombre.trim().length < 2) {
            setError('El nombre debe tener al menos 2 caracteres');
            return false;
        }
        if (!formulario.email.includes('@')) {
            setError('Ingresa un correo electronico valido');
            return false;
        }
        if (formulario.password.length < 6) {
            setError('La contrasena debe tener al menos 6 caracteres');
            return false;
        }
        return true;
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setError('');

        if (!validarFormulario()) return;

        setCargando(true);
        try {
            const respuesta = await registrarUsuario(formulario);
            localStorage.setItem('token', respuesta.token);
            localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));
            navegar('/');
        } catch (err) {
            const errorApi = err.response?.data?.error;
            const detalle = errorApi?.details?.[0]?.mensaje;
            setError(detalle || errorApi?.message || 'Error al registrar usuario');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6">
                <h1 className="text-2xl font-bold text-slate-800 text-center mb-6">
                    Crear Cuenta en MiniAula
                </h1>

                {error && (
                    <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Nombre completo
                        </label>
                        <input
                            type="text"
                            name="nombre"
                            value={formulario.nombre}
                            onChange={manejarCambio}
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Tu nombre"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Correo electronico
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formulario.email}
                            onChange={manejarCambio}
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="correo@miniaula.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Contrasena
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={formulario.password}
                            onChange={manejarCambio}
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Minimo 6 caracteres"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Rol
                        </label>
                        <select
                            name="rol"
                            value={formulario.rol}
                            onChange={manejarCambio}
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                            <option value="estudiante">Estudiante</option>
                            <option value="instructor">Instructor</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={cargando}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 rounded-lg transition"
                    >
                        {cargando ? 'Registrando...' : 'Registrarse'}
                    </button>
                </form>

                <p className="text-center text-sm text-slate-600 mt-4">
                    ¿Ya tienes cuenta?{' '}
                    <Link to="/login" className="text-blue-600 font-medium hover:underline">
                        Inicia sesion
                    </Link>
                </p>
            </div>
        </div>
    );
}