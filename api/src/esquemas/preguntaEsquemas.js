import { z } from 'zod';

export const esquemaId = z.object({
    id: z.coerce.number().int().positive()
});

export const esquemaPregunta = z.object({
    enunciado: z.string().min(5),
    opciones: z.array(z.string().min(1)).min(2),
    indiceCorrecto: z.number().int().min(0)
}).refine((data) => data.indiceCorrecto < data.opciones.length, {
    message: 'indiceCorrecto fuera de rango'
});