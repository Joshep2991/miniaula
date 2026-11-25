import * as progresoServicio from '../servicios/progresoServicio.js';

export const enviarIntento = async (req, res, next) => {
    try {
        const resultado = await progresoServicio.registrarIntentoCuestionario(
            req.leccion,
            req.inscripcion,
            req.datosValidados.body.respuestas
        );
        res.status(200).json(resultado);
    } catch (error) {
        next(error);
    }
};

export const obtenerProgreso = async (req, res, next) => {
    try {
        const progreso = await progresoServicio.obtenerProgresoCurso(
            req.curso,
            req.inscripcion
        );
        res.status(200).json(progreso);
    } catch (error) {
        next(error);
    }
};