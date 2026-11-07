import { verificarToken } from '../utilidades/jwt.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

const PREFIJO_BEARER = 'Bearer ';

export const verificarSesion = (req, res, next) => {
    const cabecera = req.headers.authorization;

    if (!cabecera || !cabecera.startsWith(PREFIJO_BEARER)) {
        return next(new ErrorAplicacion(401, 'NO_AUTENTICADO', 'Falta el token de autenticacion'));
    }

    try {
        const { id, rol } = verificarToken(cabecera.slice(PREFIJO_BEARER.length));
        req.usuario = { id, rol };
        next();
    } catch (error) {
        next(error);
    }
};

export const requerirRol = (...rolesPermitidos) => (req, res, next) => {
    if (!req.usuario || !rolesPermitidos.includes(req.usuario.rol)) {
        return next(new ErrorAplicacion(403, 'ACCESO_DENEGADO', 'No tienes permiso para esta accion'));
    }
    next();
};