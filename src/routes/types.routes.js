import { Router } from 'express';
import { tipos, filtrarPorTipo } from '../controllers/pokemon.controller.js';

const router = Router();

router.get('/', tipos);
router.get('/:name', filtrarPorTipo);

export default router;