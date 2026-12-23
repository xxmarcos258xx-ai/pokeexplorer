import { Router } from 'express';
import { crearColeccion } from '../controllers/coleccion.controller.js';

const router = Router();
const equipo = crearColeccion('team', 6);

router.get('/', equipo.listar);
router.post('/', equipo.agregar);
router.delete('/:id', equipo.eliminar);

export default router;