import { Outlet } from 'react-router-dom';
import BarraNavegacion from './BarraNavegacion.jsx';

export default function DisenoPrincipal() {
    return (
        <div className="min-h-screen min-w-0 bg-slate-100">
            <BarraNavegacion />

            <main className="w-full min-w-0 max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
                <Outlet />
            </main>
        </div>
    );
}