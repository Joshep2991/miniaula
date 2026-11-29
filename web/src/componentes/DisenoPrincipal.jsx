import { Outlet } from 'react-router-dom';
import BarraNavegacion from './BarraNavegacion.jsx';

export default function DisenoPrincipal() {
    return (
        <div className="min-h-screen min-w-0 flex flex-col bg-marca-crema text-marca-tinta">
            <BarraNavegacion />

            <main className="w-full min-w-0 max-w-7xl mx-auto flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
                <Outlet />
            </main>

            <footer className="mt-8 border-t border-marca-borde">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-marca-secundario">
                    <span className="font-semibold text-marca-petroleo">
                        MiniAula
                    </span>

                    <span>
                        Un espacio para aprender.
                    </span>

                    <span>
                        Ingenieria Web 2
                    </span>
                </div>
            </footer>
        </div>
    );
}