import { Router } from 'express';
import * as controller from '../controllers/comentariosController.js';

const router = Router();

router.get('/', controller.listar);
router.get('/:id', controller.listarPorId);
router.post('/', controller.criar);
router.put('/:id', controller.editar);
router.delete('/:id', controller.deletar);

export default router;