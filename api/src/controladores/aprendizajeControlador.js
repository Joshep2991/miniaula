import * as aprendizajeServicio from '../servicios/aprendizajeServicio.js';

export const obtenerLeccion = async (req, res, next) => {
    try {
        const resultado = await aprendizajeServicio.obtenerLeccionEstudiante(
            req.leccion,
            req.inscripcion
        );

        res.status(200).json(resultado);
    } catch (error) {
        next(error);
    }
};

export const completarLeccion = async (req, res, next) => {
    try {
        const resultado = await aprendizajeServicio.completarLeccion(
            req.leccion,
            req.inscripcion
        );

        res.status(200).json(resultado);
    } catch (error) {
        next(error);
    }
};