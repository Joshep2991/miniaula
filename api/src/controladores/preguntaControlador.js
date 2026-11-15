import * as preguntaServicio from '../servicios/preguntaServicio.js';

export const crearPregunta = async (req, res, next) => {
    try {
        const pregunta = await preguntaServicio.crearPregunta(req.leccion, req.body);
        res.status(201).json({ mensaje: 'Pregunta creada con exito', pregunta });
    } catch (error) {
        next(error);
    }
};

export const actualizarPregunta = async (req, res, next) => {
    try {
        const pregunta = await preguntaServicio.actualizarPregunta(req.pregunta, req.body);
        res.status(200).json({ mensaje: 'Pregunta actualizada con exito', pregunta });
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