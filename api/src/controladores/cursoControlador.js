import * as cursoServicio from '../servicios/cursoServicio.js';

export const obtenerCursos = async (req, res, next) => {
    try {
        const resultado = await cursoServicio.obtenerCursos(req.datosValidados.query);
        res.status(200).json(resultado);
    } catch (error) {
        next(error);
    }
};

export const obtenerCursoPorId = async (req, res, next) => {
    try {
        const curso = await cursoServicio.obtenerCursoPorId(req.datosValidados.params.id);
        res.status(200).json(curso);
    } catch (error) {
        next(error);
    }
};

export const obtenerCursosInstructor = async (req, res, next) => {
    try {
        const datos = await cursoServicio.obtenerCursosDeInstructor(req.usuario.id);
        res.status(200).json({ datos });
    } catch (error) {
        next(error);
    }
};

export const crearCurso = async (req, res, next) => {
    try {
        const curso = await cursoServicio.crearCurso(req.usuario.id, req.body);
        res.status(201).json({ mensaje: 'Curso creado como borrador', curso });
    } catch (error) {
        next(error);
    }
};

export const actualizarCurso = async (req, res, next) => {
    try {
        const curso = await cursoServicio.actualizarCurso(req.curso, req.body);
        res.status(200).json({ mensaje: 'Curso actualizado con exito', curso });
    } catch (error) {
        next(error);
    }
};

export const eliminarCurso = async (req, res, next) => {
    try {
        await cursoServicio.eliminarCurso(req.curso.id);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};

export const cambiarEstadoCurso = async (req, res, next) => {
    try {
        const cursoActualizado = await cursoServicio.cambiarEstadoCurso(req.curso.id, req.body.estado);
        res.status(200).json({ mensaje: 'Estado actualizado con exito', curso: cursoActualizado });
    } catch (error) {
        next(error);
    }
};