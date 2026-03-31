import express from 'express';
import * as produtoController from '../controllers/produtoController.js'
import validate from '../middlewares/validate.js';
import { produtoCreateSchema, produtoUpdateSchema } from '../controllers/produtoController.js';
const router = express.Router();

router.get('/', produtoController.listarProduto);
router.post('/', validate(produtoCreateSchema), produtoController.adicionarProduto);
router.put('/:idProduto', validate(produtoUpdateSchema), produtoController.atualizarProduto);
router.delete('/:idProduto', produtoController.deletarProduto);

export default router;