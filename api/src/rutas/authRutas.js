import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { registrar, login } from '../controladores/authControlador.js';
import { validarEsquema } from '../middlewares/validarEsquema.js';

const router = Router();

const limitadorLogin = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: { estado: 'error', mensaje: 'Demasiados intentos, intente mas tarde' }
});

const esquemaRegistro = z.object({
    nombre: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6)
});

const esquemaLogin = z.object({
    email: z.string().email(),
    password: z.string().min(1)
});

router.post('/registrar', validarEsquema(esquemaRegistro), registrar);
router.post('/login', limitadorLogin, validarEsquema(esquemaLogin), login);

export default router;