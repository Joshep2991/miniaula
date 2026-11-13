import { z } from 'zod';

const titulo = z.string().trim().min(3).max(150);

const enlaceVideo = z.string().trim().max(500).refine(
    (valor) => /^https?:\/\//i.test(valor) && URL.canParse(valor),
    { message: 'El enlace del video debe empezar con http:// o https://' }
);

const esquemaLeccionContenido = z
    .object({
        titulo,
        tipo: z.literal('contenido'),
        contenido: z.string().trim().max(20000).optional(),
        videoUrl: enlaceVideo.optional()
    })
    .refine((datos) => Boolean(datos.contenido || datos.videoUrl), {
        message: 'La leccion necesita contenido de texto o un enlace de video',
        path: ['contenido']
    });

const esquemaLeccionCuestionario = z.object({
    titulo,
    tipo: z.literal('cuestionario'),
    notaMinima: z.number().int().min(0).max(100).default(70)
});

export const esquemaCrearLeccion = z.discriminatedUnion('tipo', [
    esquemaLeccionContenido,
    esquemaLeccionCuestionario
]);

export const esquemaActualizarLeccion = z
    .object({
        titulo: titulo.optional(),
        contenido: z.string().trim().max(20000).nullable().optional(),
        videoUrl: enlaceVideo.nullable().optional(),
        notaMinima: z.number().int().min(0).max(100).optional()
    })
    .refine((datos) => Object.keys(datos).length > 0, {
        message: 'Debes enviar al menos un campo para actualizar'
    });

export const esquemaReordenar = z.object({
    ids: z
        .array(z.number().int().positive())
        .min(1)
        .refine((ids) => new Set(ids).size === ids.length, {
            message: 'Los ids no pueden repetirse'
        })
});