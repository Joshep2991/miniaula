import api from './api.js';

export const obtenerCursos = async (parametros = {}) => {
    const { data } = await api.get('/cursos', { params: parametros });
    return data;
};