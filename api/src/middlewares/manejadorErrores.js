import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

export const manejadorErrores = (err, req, res, next) => {
    if (err instanceof ErrorAplicacion) {
        return res.status(err.codigoEstado).json({
            error: {
                code: err.codigo,
                message: err.message,
                details: err.detalles
            }
        });
    }

    console.error('[Error no controlado]', err);
    return res.status(500).json({
        error: {
            code: 'ERROR_INTERNO',
            message: 'Ocurrió un error interno en el servidor',
            details: null
        }
    });
};