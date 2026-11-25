import * as resumenServicio from '../servicios/resumenServicio.js';

export const obtenerResumen = async (req, res, next) => {
    try {
        const resultado = await resumenServicio.obtenerResumenCurso(
            req.curso
        );

        res.status(200).json(resultado);
    } catch (error) {
        next(error);
    }
};