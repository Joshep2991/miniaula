import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAutenticacion } from '../hooks/useAutenticacion.js';
import { ENLACES_POR_ROL } from '../utilidades/rutas.js';

const claseEnlace = ({ isActive }) =>
    `block px-3 py-2.5 rounded-lg text-sm font-medium transition ${
        isActive
            ? 'bg-blue-600 text-white'
            : 'text-slate-700 hover:bg-slate-100'
    }`;

export default function BarraNavegacion() {
    const { usuario, cerrarSesion } = useAutenticacion();
    const [menuAbierto, setMenuAbierto] = useState(false);

    const enlaces = ENLACES_POR_ROL[usuario.rol] || [];

    const cerrarMenu = () => {
        setMenuAbierto(false);
    };

    const salir = () => {
        cerrarMenu();
        cerrarSesion();
    };

    return (
        <header className="bg-white shadow-sm">
            <nav
                className="max-w-6xl mx-auto px-4 py-3"
                aria-label="Navegacion principal"
            >
                <div className="flex items-center justify-between gap-3 lg:hidden">
                    <span className="text-xl font-bold text-blue-600">
                        MiniAula
                    </span>

                    <button
                        type="button"
                        onClick={() => setMenuAbierto((anterior) => !anterior)}
                        aria-label={menuAbierto ? 'Cerrar menu' : 'Abrir menu'}
                        aria-expanded={menuAbierto}
                        aria-controls="menu-movil"
                        className="w-11 h-11 flex items-center justify-center rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true"
                        >
                            {menuAbierto ? (
                                <>
                                    <path d="M6 6l12 12" />
                                    <path d="M18 6L6 18" />
                                </>
                            ) : (
                                <>
                                    <path d="M4 6h16" />
                                    <path d="M4 12h16" />
                                    <path d="M4 18h16" />
                                </>
                            )}
                        </svg>
                    </button>
                </div>

                <div
                    id="menu-movil"
                    className={`${menuAbierto ? 'block' : 'hidden'} lg:hidden border-t border-slate-200 mt-3 pt-3 space-y-2`}
                >
                    <div className="bg-slate-100 rounded-lg p-3 mb-3">
                        <p className="font-semibold text-slate-800 break-words">
                            {usuario.nombre}
                        </p>

                        <p className="text-sm text-slate-500 capitalize">
                            {usuario.rol}
                        </p>
                    </div>

                    {enlaces.map((enlace) => (
                        <NavLink
                            key={enlace.ruta}
                            to={enlace.ruta}
                            className={claseEnlace}
                            onClick={cerrarMenu}
                        >
                            {enlace.texto}
                        </NavLink>
                    ))}

                    <div className="border-t border-slate-200 pt-3">
                        <button
                            type="button"
                            onClick={salir}
                            className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 transition"
                        >
                            Cerrar sesion
                        </button>
                    </div>
                </div>

                <div className="hidden lg:flex items-center justify-between gap-6">
                    <span className="text-xl font-bold text-blue-600 shrink-0">
                        MiniAula
                    </span>

                    <div className="flex flex-wrap items-center justify-end gap-2 min-w-0">
                        {enlaces.map((enlace) => (
                            <NavLink
                                key={enlace.ruta}
                                to={enlace.ruta}
                                className={claseEnlace}
                            >
                                {enlace.texto}
                            </NavLink>
                        ))}

                        <span className="text-sm text-slate-500 capitalize break-words">
                            {usuario.nombre} - {usuario.rol}
                        </span>

                        <button
                            type="button"
                            onClick={salir}
                            className="px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition"
                        >
                            Cerrar sesion
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    );
}