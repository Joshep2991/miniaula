export class ErrorAplicacion extends Error {
    constructor(codigoEstado, codigo, mensaje, detalles = null) {
        super(mensaje);
        this.codigoEstado = codigoEstado;
        this.codigo = codigo;
        this.detalles = detalles;
        Error.captureStackTrace(this, this.constructor);
    }
}