import * as cursoServicio from '../servicios/cursoServicio.js';

export const obtenerCursos = async (req, res, next) => {
    try {
        const resultado = await cursoServicio.obtenerCursos(req.query);
        res.json(resultado);
    } catch (error) {
        next(error);
    }
};

export const obtenerCursoPorId = async (req, res, next) => {
    try {
        const curso = await cursoServicio.obtenerCursoPorId(req.params.id);
        res.json(curso);
    } catch (error) {
        next(error);
    }
};