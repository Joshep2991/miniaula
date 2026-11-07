import api from './api.js';

export const registrarUsuario = async (datos) => {
    const { data } = await api.post('/auth/register', datos);
    return data;
};

export const iniciarSesionUsuario = async (credenciales) => {
    const { data } = await api.post('/auth/login', credenciales);
    return data;
};

export const obtenerPerfil = async () => {
    const { data } = await api.get('/users/me');
    return data;
};

export const actualizarPerfil = async (datos) => {
    const { data } = await api.put('/users/me', datos);
    return data;
};