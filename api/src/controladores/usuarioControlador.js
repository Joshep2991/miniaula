import * as usuarioServicio from '../servicios/usuarioServicio.js';

export const obtenerPerfil = async (req, res, next) => {
    try {
        const usuario = await usuarioServicio.obtenerPerfil(req.usuario.id);
        res.status(200).json({ usuario });
    } catch (error) {
        next(error);
    }
};

export const actualizarPerfil = async (req, res, next) => {
    try {
        const usuario = await usuarioServicio.actualizarPerfil(req.usuario.id, req.body);
        res.status(200).json({ mensaje: 'Perfil actualizado con exito', usuario });
    } catch (error) {
        next(error);
    }
};