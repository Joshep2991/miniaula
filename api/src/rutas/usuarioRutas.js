import { Router } from 'express';
import { z } from 'zod';
import { obtenerPerfil, actualizarPerfil } from '../controladores/usuarioControlador.js';
import { verificarSesion } from '../middlewares/autenticar.js';
import { validarEsquema } from '../middlewares/validarEsquema.js';

const router = Router();

const esquemaActualizarPerfil = z
    .object({
        nombre: z.string().trim().min(2).optional(),
        email: z.string().email().optional()
    })
    .refine((datos) => datos.nombre !== undefined || datos.email !== undefined, {
        message: 'Debes enviar nombre o email'
    });

router.use(verificarSesion);

router.get('/me', obtenerPerfil);
router.put('/me', validarEsquema(esquemaActualizarPerfil), actualizarPerfil);

export default router;