import { z } from 'zod';

export const esquemaPregunta = z
    .object({
        enunciado: z.string().trim().min(5).max(500),
        opciones: z.array(z.string().trim().min(1).max(200)).min(2).max(10),
        indiceCorrecto: z.number().int().min(0)
    })
    .refine((datos) => datos.indiceCorrecto < datos.opciones.length, {
        message: 'indiceCorrecto fuera de rango',
        path: ['indiceCorrecto']
    });