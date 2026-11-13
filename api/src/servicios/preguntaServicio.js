import { Pregunta } from '../modelos/index.js';

export const crearPregunta = async (leccionId, datos) => {
    return await Pregunta.create({ ...datos, leccionId });
};

export const actualizarPregunta = async (pregunta, datos) => {
    return await pregunta.update(datos);
};

export const eliminarPregunta = async (pregunta) => {
    await pregunta.destroy();
};