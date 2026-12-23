import { Router } from 'express';
import { crearColeccion } from '../controllers/coleccion.controller.js';

const router = Router();
const favoritos = crearColeccion('favorites');

router.get('/', favoritos.listar);
router.post('/', favoritos.agregar);
router.delete('/:id', favoritos.eliminar);

export default router;