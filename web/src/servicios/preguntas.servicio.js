import api from './api.js';

export const obtenerLeccionesCurso = async (cursoId) => {
    const { data } = await api.get(`/cursos/${cursoId}/lecciones`);
    return data;
};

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