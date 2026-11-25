import api from './api.js';

export const obtenerProgresoCurso = async (id) => {
    const { data } = await api.get(`/cursos/${id}/progreso`);
    return data;
};

export const obtenerLeccionEstudiante = async (id) => {
    const { data } = await api.get(`/lecciones/${id}`);
    return data;
};

export const completarLeccion = async (id) => {
    const { data } = await api.post(`/lecciones/${id}/completar`);
    return data;
};

export const registrarIntentoCuestionario = async (id, respuestas) => {
    const { data } = await api.post(`/lecciones/${id}/intentos`, { respuestas });
    return data;
};