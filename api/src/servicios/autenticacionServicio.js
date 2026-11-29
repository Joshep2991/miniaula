import bcrypt from 'bcrypt';
import { Usuario } from '../modelos/index.js';
import { generarToken } from '../utilidades/jwt.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

const RONDAS_BCRYPT = 10;

const formatearUsuario = (usuario) => ({
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
    rol: usuario.rol
});

export const registrar = async ({ nombre, email, password, rol }) => {
    const usuarioExistente = await Usuario.findOne({ where: { email } });

    if (usuarioExistente) {
        throw new ErrorAplicacion(409, 'EMAIL_DUPLICADO', 'El email ya esta registrado');
    }

    const passwordHash = await bcrypt.hash(password, RONDAS_BCRYPT);

    try {
        const usuario = await Usuario.create({ nombre, email, passwordHash, rol });

        return {
            mensaje: 'Usuario registrado con exito',
            token: generarToken(usuario),
            usuario: formatearUsuario(usuario)
        };
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            throw new ErrorAplicacion(409, 'EMAIL_DUPLICADO', 'El email ya esta registrado');
        }

        throw error;
    }
};

export const iniciarSesion = async ({ email, password }) => {
    const usuario = await Usuario.findOne({ where: { email } });

    if (!usuario || !await bcrypt.compare(password, usuario.passwordHash)) {
        throw new ErrorAplicacion(401, 'CREDENCIALES_INVALIDAS', 'Credenciales invalidas');
    }

    return {
        mensaje: 'Login exitoso',
        token: generarToken(usuario),
        usuario: formatearUsuario(usuario)
    };
};