import jwt from 'jsonwebtoken';

export const generarToken = (usuario) => {
    return jwt.sign(
        { id: usuario.id, rol: usuario.rol },
        process.env.JWT_SECRET || 'secreto_desarrollo',
        { expiresIn: '24h' }
    );
};