import express from 'express';
import * as compraController from '../controllers/compraController.js';
import validate from '../middlewares/validate.js';
import { compraCreateSchema, compraUpdateSchema } from '../controllers/compraController.js';

const router = express.Router();

router.get('/', compraController.listarCompra);

router.get('/:codcompra', compraController.listarCodCompra);

router.post('/', validate(compraCreateSchema), compraController.adicionarCompra);

router.put('/:codcompra', validate(compraUpdateSchema), compraController.atualizarCompra);

router.delete('/:codcompra', compraController.deletarCompra);

export default router;