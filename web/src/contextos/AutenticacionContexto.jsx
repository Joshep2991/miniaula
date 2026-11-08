import { useCallback, useMemo, useState } from 'react';
import { ContextoAutenticacion } from './contextoAutenticacion.js';

const CLAVE_TOKEN = 'token';
const CLAVE_USUARIO = 'usuario';

const leerUsuarioGuardado = () => {
    try {
        return JSON.parse(localStorage.getItem(CLAVE_USUARIO));
    } catch {
        return null;
    }
};

export default function ProveedorAutenticacion({ children }) {
    const [token, setToken] = useState(() => localStorage.getItem(CLAVE_TOKEN));
    const [usuario, setUsuario] = useState(leerUsuarioGuardado);

    const iniciarSesion = useCallback((nuevoToken, nuevoUsuario) => {
        localStorage.setItem(CLAVE_TOKEN, nuevoToken);
        localStorage.setItem(CLAVE_USUARIO, JSON.stringify(nuevoUsuario));
        setToken(nuevoToken);
        setUsuario(nuevoUsuario);
    }, []);

    const cerrarSesion = useCallback(() => {
        localStorage.removeItem(CLAVE_TOKEN);
        localStorage.removeItem(CLAVE_USUARIO);
        setToken(null);
        setUsuario(null);
    }, []);

    const actualizarUsuario = useCallback((datos) => {
        const usuarioActualizado = { ...usuario, ...datos };
        localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuarioActualizado));
        setUsuario(usuarioActualizado);
    }, [usuario]);

    const valor = useMemo(
        () => ({ usuario, token, iniciarSesion, cerrarSesion, actualizarUsuario }),
        [usuario, token, iniciarSesion, cerrarSesion, actualizarUsuario]
    );

    return (
        <ContextoAutenticacion.Provider value={valor}>
            {children}
        </ContextoAutenticacion.Provider>
    );
}