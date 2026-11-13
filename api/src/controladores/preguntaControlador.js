import * as preguntaServicio from '../servicios/preguntaServicio.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

export const crearPregunta = async (req, res, next) => {
    try {
        if (req.leccion.tipo !== 'cuestionario') {
            throw new ErrorAplicacion(400, 'TIPO_INVALIDO', 'La leccion debe ser cuestionario');
        }
        const pregunta = await preguntaServicio.crearPregunta(req.leccion.id, req.body);
        res.status(201).json(pregunta);
    } catch (error) {
        next(error);
    }
};

export const actualizarPregunta = async (req, res, next) => {
    try {
        const pregunta = await preguntaServicio.actualizarPregunta(req.pregunta, req.body);
        res.status(200).json(pregunta);
    } catch (error) {
        next(error);
    }
};

export const eliminarPregunta = async (req, res, next) => {
    try {
        await preguntaServicio.eliminarPregunta(req.pregunta);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};