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
    nombre: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(150),
    password: z.string().min(6).refine(
        (valor) => Buffer.byteLength(valor, 'utf8') <= 72,
        { message: 'La contraseña supera la longitud permitida' }
    ),
    rol: z.enum(['estudiante', 'instructor']).default('estudiante')
});

const esquemaLogin = z.object({
    email: z.string().trim().email().max(150),
    password: z.string().min(1)
});

router.post('/register', validarEsquema(esquemaRegistro), registrar);
router.post('/login', limitadorLogin, validarEsquema(esquemaLogin), login);

export default router;