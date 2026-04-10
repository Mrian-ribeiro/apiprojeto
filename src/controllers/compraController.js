import * as compraService from '../services/compraService.js';
import Joi from 'joi';

export const compraCreateSchema = Joi.object({
    quantidade: Joi.string().required(),
    valor: Joi.number().required(),
    idProduto: Joi.string().required(),
    cnpj: Joi.string().length(14).required(),
});

export const compraUpdateSchema = Joi.object({
    quantidade: Joi.string(),
    valor: Joi.number(),
    idProduto: Joi.string(),
    cnpj: Joi.string().length(14),
}).min(1);

export const listarCompra = async (req, res) => {
    try {
        const compras = await compraService.listarCompras();
        res.status(200).json(compras);
    } catch (error) {
        console.error('Erro ao buscar compras:', error);
        res.status(500).json({ error: 'Erro interno no Servidor' });
    }
};

export const listarCodCompra = async (req, res) => {
    try {
        const { codcompra } = req.params;
        const compra = await compraService.listarCodCompra(codcompra);
        if (!compra) {
            return res.status(404).json({ error: 'Compra não encontrada' });
        }
        res.status(200).json(compra);
    } catch (error) {
        console.error('Erro ao buscar compra:', error);
        res.status(500).json({ error: 'Erro interno no Servidor' });
    }
};


export const adicionarCompra = async (req, res) => {
    try {
        const novaCompra = await compraService.create(req.body);
        res.status(201).json({ message: 'Compra adicionada com sucesso', data: novaCompra });
    } catch (error) {
        console.error('Erro ao adicionar compra:', error);
        res.status(500).json({ error: 'Erro interno no Servidor' });
    }
};

export const atualizarCompra = async (req, res) => {
    try {
        const { codcompra } = req.params;
        const updated = await compraService.update(codcompra, req.body);
        if (!updated) {
            return res.status(404).json({ error: 'Compra não encontrada' });
        }
        res.status(200).json({ message: 'Compra atualizada com sucesso' });
    } catch (error) {
        console.error('Erro ao atualizar compra:', error);
        res.status(500).json({ error: 'Erro interno no Servidor' });
    }
};

export const deletarCompra = async (req, res) => {
    try {
        const { codcompra } = req.params;
        await compraService.remove(codcompra);
        res.status(200).json({ message: 'Compra deletada com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar compra:', error);
        res.status(500).json({ error: 'Erro interno no Servidor' });
    }
};

