import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAutenticacion } from '../hooks/useAutenticacion.js';
import { RUTA_INICIO_POR_ROL } from '../utilidades/rutas.js';

export default function RutaPublica() {
    const { token, usuario } = useAutenticacion();
    const ubicacion = useLocation();

    if (token && usuario) {
        const destino = ubicacion.state?.desde?.pathname || RUTA_INICIO_POR_ROL[usuario.rol];
        return <Navigate to={destino} replace />;
    }

    return <Outlet />;
}