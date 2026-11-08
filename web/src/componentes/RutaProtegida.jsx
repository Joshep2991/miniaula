import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAutenticacion } from '../hooks/useAutenticacion.js';
import { RUTA_INICIO_POR_ROL } from '../utilidades/rutas.js';

export default function RutaProtegida({ rolesPermitidos }) {
    const { token, usuario } = useAutenticacion();
    const ubicacion = useLocation();

    if (!token || !usuario) {
        return <Navigate to="/login" replace state={{ desde: ubicacion }} />;
    }

    if (rolesPermitidos && !rolesPermitidos.includes(usuario.rol)) {
        return <Navigate to={RUTA_INICIO_POR_ROL[usuario.rol]} replace />;
    }

    return <Outlet />;
}