import express from 'express';
import * as compraController from '../controllers/compraController.js';
import validate from '../middlewares/validate.js';
import { compraCreateSchema, compraUpdateSchema } from '../controllers/compraController.js';
const router = express.Router();

router.get('/', compraController.listarCompra);
router.get('/:idCompra', compraController.listarCompra);
router.post('/', validate(compraCreateSchema), compraController.adicionarCompra);
router.put('/:idCompra', validate(compraUpdateSchema), compraController.atualizarCompra);
router.delete('/:idCompra', compraController.deletarCompra);