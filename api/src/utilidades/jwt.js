import jwt from 'jsonwebtoken';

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