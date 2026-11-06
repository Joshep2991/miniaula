import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

export const validarEsquema = (esquema) => (req, res, next) => {
    try {
        req.body = esquema.parse(req.body);
        next();
    } catch (err) {
        const fallos = err.errors || err.issues;
        
        if (fallos) {
            const mensajes = fallos.map((e) => `${e.path.join('.')}: ${e.message}`).join(' | ');
            next(new ErrorAplicacion(`Validacion fallida - ${mensajes}`, 400));
        } else {
            next(err);
        }
    }
};