import { useCallback, useEffect, useState } from 'react';
import { obtenerMensajeError } from '../utilidades/errores.js';

export const usePeticion = (funcionPeticion, parametros = null) => {
    const clave = JSON.stringify(parametros);
    const [recarga, setRecarga] = useState(0);
    const [resultado, setResultado] = useState({ solicitud: null, datos: null, error: '' });
    const solicitud = `${clave}#${recarga}`;

    useEffect(() => {
        let activo = true;

        funcionPeticion(JSON.parse(clave))
            .then((datos) => {
                if (activo) {
                    setResultado({ solicitud, datos, error: '' });
                }
            })
            .catch((error) => {
                if (activo) {
                    setResultado({
                        solicitud,
                        datos: null,
                        error: obtenerMensajeError(error, 'No se pudieron cargar los datos')
                    });
                }
            });

        return () => {
            activo = false;
        };
    }, [funcionPeticion, clave, solicitud]);

    const recargar = useCallback(() => setRecarga((veces) => veces + 1), []);

    const cargando = resultado.solicitud !== solicitud;

    return {
        datos: cargando ? null : resultado.datos,
        cargando,
        error: cargando ? '' : resultado.error,
        recargar
    };
};