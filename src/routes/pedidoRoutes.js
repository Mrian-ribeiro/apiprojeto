import express from 'express';
import * as pedidoController from '../controllers/pedidoController.js';
import validate from '../middlewares/validate.js';
import { pedidoCreateSchema, pedidoUpdateSchema } from '../controllers/pedidoController.js';
const router = express.Router();

router.get('/', pedidoController.listarPedido);
router.get('/:idPedido', pedidoController.listarPedido);
router.post('/', validate(pedidoCreateSchema), pedidoController.adicionarPedido);
router.put('/:idPedido', validate(pedidoUpdateSchema), pedidoController.atualizarPedido);
router.delete('/:idPedido', pedidoController.deletarPedido);

export default router;