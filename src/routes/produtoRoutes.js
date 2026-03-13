import express from 'express';
import * as produtoController from '../controllers/produtoController.js'
import validate from '../middlewares/validate.js';
import { produtoCreateSchema, produtoUpdateSchema } from '../controllers/produtoController.js';
const router = express.Router();

router.get('/', produtoController)