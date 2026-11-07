import { Usuario } from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

const CAMPOS_PUBLICOS = ['id', 'nombre', 'email', 'rol', 'creadoEn'];

const buscarUsuario = async (id) => {
    const usuario = await Usuario.findByPk(id, { attributes: CAMPOS_PUBLICOS });
    if (!usuario) {
        throw new ErrorAplicacion(404, 'USUARIO_NO_ENCONTRADO', 'Usuario no encontrado');
    }
    return usuario;
};

export const obtenerPerfil = (id) => buscarUsuario(id);

export const actualizarPerfil = async (id, datos) => {
    const usuario = await buscarUsuario(id);

    try {
        await usuario.update(datos);
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            throw new ErrorAplicacion(409, 'EMAIL_DUPLICADO', 'El email ya esta registrado');
        }
        throw error;
    }

    return usuario;
};