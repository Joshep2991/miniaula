import api from './api.js';

export const obtenerLecciones = async (cursoId) => {
    const { data } = await api.get(`/cursos/${cursoId}/lecciones`);
    return data.datos;
};

export const crearLeccion = async (cursoId, datos) => {
    const { data } = await api.post(`/cursos/${cursoId}/lecciones`, datos);
    return data;
};

export const actualizarLeccion = async (id, datos) => {
    const { data } = await api.put(`/lecciones/${id}`, datos);
    return data;
};

export const eliminarLeccion = async (id) => {
    await api.delete(`/lecciones/${id}`);
};

export const reordenarLecciones = async (cursoId, ids) => {
    const { data } = await api.patch(`/cursos/${cursoId}/lecciones/orden`, { ids });
    return data;
};