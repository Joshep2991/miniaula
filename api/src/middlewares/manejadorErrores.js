import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

export const manejadorErrores = (error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error instanceof ErrorAplicacion) {
        return res.status(error.codigoEstado).json({
            error: {
                code: error.codigo,
                message: error.message,
                details: error.detalles
            }
        });
    }

    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            error: {
                code: 'JSON_INVALIDO',
                message: 'El cuerpo de la peticion contiene un JSON invalido',
                details: null
            }
        });
    }

    if (error.type === 'entity.too.large') {
        return res.status(413).json({
            error: {
                code: 'PETICION_DEMASIADO_GRANDE',
                message: 'El cuerpo de la peticion supera el tamaño permitido',
                details: null
            }
        });
    }

    console.error('Error no controlado:', error.name);

    return res.status(500).json({
        error: {
            code: 'ERROR_INTERNO',
            message: 'Ocurrio un error interno en el servidor',
            details: null
        }
    });
};