import { NavLink } from 'react-router-dom';
import { useAutenticacion } from '../hooks/useAutenticacion.js';
import { ENLACES_POR_ROL } from '../utilidades/rutas.js';

const claseEnlace = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
        isActive ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-100'
    }`;

export default function BarraNavegacion() {
    const { usuario, cerrarSesion } = useAutenticacion();
    const enlaces = ENLACES_POR_ROL[usuario.rol] || [];

    return (
        <header className="bg-white shadow-sm">
            <nav className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xl font-bold text-blue-600">MiniAula</span>

                <div className="flex flex-wrap items-center gap-2">
                    {enlaces.map((enlace) => (
                        <NavLink key={enlace.ruta} to={enlace.ruta} className={claseEnlace}>
                            {enlace.texto}
                        </NavLink>
                    ))}

                    <span className="hidden sm:inline text-sm text-slate-500 capitalize">
                        {usuario.nombre} - {usuario.rol}
                    </span>

                    <button
                        type="button"
                        onClick={cerrarSesion}
                        className="px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition"
                    >
                        Cerrar sesion
                    </button>
                </div>
            </nav>
        </header>
    );
}