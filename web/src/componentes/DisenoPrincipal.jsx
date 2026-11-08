import { Outlet } from 'react-router-dom';
import BarraNavegacion from './BarraNavegacion.jsx';

export default function DisenoPrincipal() {
    return (
        <div className="min-h-screen bg-slate-100">
            <BarraNavegacion />
            <main className="max-w-5xl mx-auto px-4 py-6">
                <Outlet />
            </main>
        </div>
    );
}