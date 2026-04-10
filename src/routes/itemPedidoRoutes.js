import express from "express";
import * as itemPedidoController from "../controllers/itemPedidoController.js";
import validate from "../middlewares/validate.js";
import { itemPedidoCreateSchema, itemPedidoUpdateSchema } from "../controllers/itemPedidoController.js";
// import e from "express";

const router = express.Router();

router.get('/', itemPedidoController.listarItemPedido);
router.get('/:idItem', itemPedidoController.listarItemPedidoPorIdItem);
router.post('/', validate(itemPedidoCreateSchema), itemPedidoController.adicionarItemPedido);
router.put('/:idItem', validate(itemPedidoUpdateSchema), itemPedidoController.atualizarItemPedido);
router.delete('/:idItem', itemPedidoController.deletarItemPedido);

export default router;