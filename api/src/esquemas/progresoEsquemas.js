import { z } from 'zod';

export const esquemaEnviarIntento = z.object({
    respuestas: z.array(
        z.object({
            preguntaId: z.number().int().positive(),
            indiceSeleccionado: z.number().int().min(0)
        })
    ).min(1, 'Debes enviar al menos una respuesta')
});