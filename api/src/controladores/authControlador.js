import bcrypt from 'bcrypt';
import { Usuario } from '../modelos/index.js';
import { generarToken } from '../utilidades/jwt.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

export const registrar = async (req, res, next) => {
    try {
        const { nombre, email, password } = req.body;
        
        const usuarioExistente = await Usuario.findOne({ where: { email } });
        if (usuarioExistente) {
            throw new ErrorAplicacion('El email ya esta registrado', 400);
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            passwordHash,
            rol: 'estudiante'
        });

        const token = generarToken(nuevoUsuario);

        res.status(201).json({
            mensaje: 'Usuario registrado con exito',
            token,
            usuario: {
                id: nuevoUsuario.id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email,
                rol: nuevoUsuario.rol
            }
        });
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const usuario = await Usuario.findOne({ where: { email } });
        if (!usuario) {
            throw new ErrorAplicacion('Credenciales invalidas', 401);
        }

        const passwordValida = await bcrypt.compare(password, usuario.passwordHash);
        if (!passwordValida) {
            throw new ErrorAplicacion('Credenciales invalidas', 401);
        }

        const token = generarToken(usuario);

        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            }
        });
    } catch (error) {
        next(error);
    }
};