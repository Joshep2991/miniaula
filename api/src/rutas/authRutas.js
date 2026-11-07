import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { registrar, login } from '../controladores/authControlador.js';
import { validarEsquema } from '../middlewares/validarEsquema.js';

const router = Router();

const limitadorLogin = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        error: {
            code: 'DEMASIADOS_INTENTOS',
            message: 'Demasiados intentos de login, intente mas tarde',
            details: null
        }
    }
});

const esquemaRegistro = z.object({
    nombre: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    rol: z.enum(['estudiante', 'instructor']).default('estudiante')
});

const esquemaLogin = z.object({
    email: z.string().email(),
    password: z.string().min(1)
});

router.post('/register', validarEsquema(esquemaRegistro), registrar);
router.post('/login', limitadorLogin, validarEsquema(esquemaLogin), login);

export default router;
