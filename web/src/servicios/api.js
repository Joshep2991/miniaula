import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api'
});

api.interceptors.request.use((configuracion) => {
    const token = localStorage.getItem('token');
    if (token) {
        configuracion.headers.Authorization = `Bearer ${token}`;
    }
    return configuracion;
});

api.interceptors.response.use(
    (respuesta) => respuesta,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
            if (window.location.pathname !== '/login' && window.location.pathname !== '/registro') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default api;