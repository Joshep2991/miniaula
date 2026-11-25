import api from './api.js';

export const obtenerCursos = async (parametros = {}) => {
    const { data } = await api.get('/cursos', { params: parametros });
    return data;
};

export const obtenerDetalleCurso = async (id) => {
    const { data } = await api.get(`/cursos/${id}`);
    return data;
};

export const obtenerCursosInstructor = async () => {
    const { data } = await api.get('/instructor/cursos');
    return data;
};

export const cambiarEstadoCurso = async (id, estado) => {
    const { data } = await api.patch(`/cursos/${id}/estado`, { estado });
    return data;
};

export const eliminarCurso = async (id) => {
    await api.delete(`/cursos/${id}`);
};

export const crearCurso = async (datos) => {
    const { data } = await api.post('/cursos', datos);
    return data;
};

export const actualizarCurso = async (id, datos) => {
    const { data } = await api.put(`/cursos/${id}`, datos);
    return data;
};

export const inscribirseEnCurso = async (id) => {
    const { data } = await api.post(`/cursos/${id}/inscripcion`);
    return data;
};

export const obtenerMisCursos = async () => {
    const { data } = await api.get('/inscripciones/mias');
    return data.datos;
};

export const obtenerResumenCurso = async (id) => {
    const { data } = await api.get(`/instructor/cursos/${id}/resumen`);
    return data;
};