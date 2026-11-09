import { z } from 'zod';

const NIVELES = ['Basico', 'Intermedio', 'Avanzado'];

const esquemaCurso = z.object({
    titulo: z.string().trim().min(3).max(150),
    descripcion: z.string().trim().max(2000).optional(),
    categoria: z.string().trim().min(2).max(80),
    nivel: z.enum(NIVELES)
});

export const esquemaId = z.object({
    id: z.coerce.number().int().positive()
});

export const esquemaListado = z.object({
    q: z.string().trim().min(1).optional(),
    categoria: z.string().trim().min(1).optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(6)
});

export const esquemaCrearCurso = esquemaCurso;

export const esquemaActualizarCurso = esquemaCurso
    .partial()
    .refine((datos) => Object.keys(datos).length > 0, {
        message: 'Debes enviar al menos un campo para actualizar'
    });

    export const esquemaCambiarEstado = z.object({
    estado: z.enum(['publicado', 'archivado'], {
        errorMap: () => ({ message: "El estado debe ser 'publicado' o 'archivado'" })
    })
});