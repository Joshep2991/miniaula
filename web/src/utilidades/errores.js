export const obtenerMensajeError = (error, mensajePorDefecto) => {
    if (!error.response) {
        return 'No se pudo conectar con el servidor';
    }
    const errorApi = error.response.data?.error;
    const detalle = errorApi?.details?.[0]?.mensaje;
    return detalle || errorApi?.message || mensajePorDefecto;
};