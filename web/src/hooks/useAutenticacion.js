import { useContext } from 'react';
import { ContextoAutenticacion } from '../contextos/contextoAutenticacion.js';

export const useAutenticacion = () => {
    const contexto = useContext(ContextoAutenticacion);
    if (!contexto) {
        throw new Error('useAutenticacion debe usarse dentro de ProveedorAutenticacion');
    }
    return contexto;
};