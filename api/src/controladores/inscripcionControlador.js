import * as inscripcionServicio from '../servicios/inscripcionServicio.js';

export const inscribirse = async (req, res, next) => {
    try {
        const inscripcion = await inscripcionServicio.inscribirEstudiante(
            req.usuario.id,
            req.datosValidados.params.id
        );
        res.status(201).json({ mensaje: 'Inscripcion realizada con exito', inscripcion });
    } catch (error) {
        next(error);
    }
};

export const obtenerMisCursos = async (req, res, next) => {
    try {
        const datos = await inscripcionServicio.obtenerCursosDelEstudiante(req.usuario.id);
        res.status(200).json({ datos });
    } catch (error) {
        next(error);
    }
};