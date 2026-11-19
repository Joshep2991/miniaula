import api from './api.js';

export { obtenerLecciones as obtenerLeccionesCurso } from './lecciones.servicio.js';

export const crearPregunta = async (leccionId, pregunta) => {
    const { data } = await api.post(`/lecciones/${leccionId}/preguntas`, pregunta);
    return data;
};

export const actualizarPregunta = async (id, pregunta) => {
    const { data } = await api.put(`/preguntas/${id}`, pregunta);
    return data;
};

export const eliminarPregunta = async (id) => {
    await api.delete(`/preguntas/${id}`);
};