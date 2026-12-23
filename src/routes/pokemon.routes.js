import { Router } from 'express';
import { listar, consultarUno } from '../controllers/pokemon.controller.js';

const router = Router();

router.get('/', listar);
router.get('/:id', consultarUno);

export default router;