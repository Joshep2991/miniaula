import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

export const validarEsquema = (esquema) => (req, res, next) => {
    try {
        esquema.parse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        next();
    } catch (err) {
        const detalles = err.errors.map((e) => ({
            campo: e.path.join('.'),
            mensaje: e.message,
        }));
        
        next(new ErrorAplicacion(400, 'ERROR_VALIDACION', 'Datos de entrada inválidos', detalles));
    }
};