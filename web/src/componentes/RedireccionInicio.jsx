import { Navigate } from 'react-router-dom';
import { useAutenticacion } from '../hooks/useAutenticacion.js';
import { RUTA_INICIO_POR_ROL } from '../utilidades/rutas.js';

export default function RedireccionInicio() {
    const { token, usuario } = useAutenticacion();

    if (!token || !usuario) {
        return <Navigate to="/login" replace />;
    }

    return <Navigate to={RUTA_INICIO_POR_ROL[usuario.rol]} replace />;
}