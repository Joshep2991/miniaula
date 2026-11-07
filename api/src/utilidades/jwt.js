import jwt from 'jsonwebtoken';
import { ErrorAplicacion } from './ErrorAplicacion.js';

const obtenerSecreto = () => {
    const secreto = process.env.JWT_SECRETO;
    if (!secreto) {
        throw new Error('Falta la variable JWT_SECRETO en el .env');
    }
    return secreto;
};

export const generarToken = (usuario) => jwt.sign(
    { id: usuario.id, rol: usuario.rol },
    obtenerSecreto(),
    { expiresIn: '24h' }
);

export const verificarToken = (token) => {
    const secreto = obtenerSecreto();
    try {
        return jwt.verify(token, secreto);
    } catch {
        throw new ErrorAplicacion(401, 'TOKEN_INVALIDO', 'Token invalido o expirado');
    }
};