import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

export const validarEsquema = (esquema, origen = 'body') => (req, res, next) => {
    const resultado = esquema.safeParse(req[origen]);

    if (!resultado.success) {
        const detalles = resultado.error.issues.map((problema) => ({
            campo: problema.path.join('.'),
            mensaje: problema.message
        }));
        return next(new ErrorAplicacion(400, 'ERROR_VALIDACION', 'Datos de entrada invalidos', detalles));
    }

    req.datosValidados = { ...req.datosValidados, [origen]: resultado.data };

    if (origen === 'body') {
        req.body = resultado.data;
    }

    next();
};