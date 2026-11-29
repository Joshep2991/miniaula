import * as autenticacionServicio from '../servicios/autenticacionServicio.js';

export const registrar = async (req, res, next) => {
    try {
        const resultado = await autenticacionServicio.registrar(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const resultado = await autenticacionServicio.iniciarSesion(req.body);
        res.status(200).json(resultado);
    } catch (error) {
        next(error);
    }
};