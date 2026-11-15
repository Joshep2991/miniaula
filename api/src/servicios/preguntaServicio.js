import { Pregunta } from '../modelos/index.js';
import { ErrorAplicacion } from '../utilidades/ErrorAplicacion.js';

export const crearPregunta = (leccion, datos) => {
    if (leccion.tipo !== 'cuestionario') {
        throw new ErrorAplicacion(
            422,
            'LECCION_NO_ES_CUESTIONARIO',
            'Solo se pueden agregar preguntas a una leccion de tipo cuestionario'
        );
    }

    return Pregunta.create({ ...datos, leccionId: leccion.id });
};

export const actualizarPregunta = (pregunta, datos) => pregunta.update(datos);

export const eliminarPregunta = (pregunta) => pregunta.destroy();