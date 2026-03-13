import express from 'express';
import * as clienteController from '../controllers/clienteController.js';
import validate from '../middlewares/validate';
import { clienteCreateSchema,clienteUpdateSchema } from '../controllers/clienteController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', validate(clienteCreateSchema), clienteController.adicionarCliente);

router.get('/',clienteController.listarClientes);

router.get('/:cpf',validate(clienteCreateSchema),
clienteController.atualizarCliente);

router.put('/:cpf',clienteController.atualizarCliente);

router.delete('/:cpf',clienteController.deletarCliente);

export default router;