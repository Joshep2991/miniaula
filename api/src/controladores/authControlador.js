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

export const registrar = async (req, res, next) => {
    try {
        const { nombre, email, password, rol } = req.body;

        const usuarioExistente = await Usuario.findOne({ where: { email } });
        if (usuarioExistente) {
            throw new ErrorAplicacion(409, 'EMAIL_DUPLICADO', 'El email ya esta registrado');
        }

        const passwordHash = await bcrypt.hash(password, RONDAS_BCRYPT);
        const nuevoUsuario = await Usuario.create({ nombre, email, passwordHash, rol });

        res.status(201).json({
            mensaje: 'Usuario registrado con exito',
            token: generarToken(nuevoUsuario),
            usuario: formatearUsuario(nuevoUsuario)
        });
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const usuario = await Usuario.findOne({ where: { email } });
        const passwordValida = usuario && await bcrypt.compare(password, usuario.passwordHash);

        if (!passwordValida) {
            throw new ErrorAplicacion(401, 'CREDENCIALES_INVALIDAS', 'Credenciales invalidas');
        }

        res.status(200).json({
            mensaje: 'Login exitoso',
            token: generarToken(usuario),
            usuario: formatearUsuario(usuario)
        });
    } catch (error) {
        next(error);
    }
};