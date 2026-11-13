import * as leccionServicio from '../servicios/leccionServicio.js';

export const obtenerLecciones = async (req, res, next) => {
    try {
        const datos = await leccionServicio.obtenerLeccionesDeCurso(req.curso.id);
        res.status(200).json({ datos });
    } catch (error) {
        next(error);
    }
};

export const crearLeccion = async (req, res, next) => {
    try {
        const leccion = await leccionServicio.crearLeccion(req.curso.id, req.body);
        res.status(201).json({ mensaje: 'Leccion creada con exito', leccion });
    } catch (error) {
        next(error);
    }
};

export const actualizarLeccion = async (req, res, next) => {
    try {
        const leccion = await leccionServicio.actualizarLeccion(req.leccion, req.body);
        res.status(200).json({ mensaje: 'Leccion actualizada con exito', leccion });
    } catch (error) {
        next(error);
    }
};

export const eliminarLeccion = async (req, res, next) => {
    try {
        await leccionServicio.eliminarLeccion(req.leccion, req.curso);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};

export const reordenarLecciones = async (req, res, next) => {
    try {
        const lecciones = await leccionServicio.reordenarLecciones(req.curso.id, req.body.ids);
        res.status(200).json({ mensaje: 'Orden actualizado con exito', lecciones });
    } catch (error) {
        next(error);
    }
};