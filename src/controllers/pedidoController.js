import { json } from 'express';
import * as pedidoService from '../services/pedidoService.js'
import joi from 'joi'

export const pedidoCreateSchema = joi.object({
    quantidade: joi.string().required(),
    datapedido: joi.string().required(),
    valortotal: joi.number().required(),
    formapagamento: joi.string().required(),
    cpf: joi.string().length(11).required(),
    idProduto: joi.number().required(),
});

export const pedidoUpdateSchema = joi.object({
    quantidade: joi.string(),
    datapedido: joi.string(),
    valortotal: joi.number(),
    formapagamento: joi.string(),
    cpf: joi.string().length(11),
    idProduto: joi.number(),
}).min(1);

export const listarPedido = async (req, res) => {
    try {
        const pedidos = await pedidoService.findAll();
        res.status(200).json(pedidos);
    } catch (error) {
        console.error('Erro ao buscar pedidos:', error);
        res.status(500).json({ error: 'Erro interno no Servidor' });
    }
};

export const adicionarPedido = async (req, res) => {
    try {
        const novoPedido = await pedidoService.create(req.body);
        res.status(201).json({ message: 'Pedido adicionado com sucesso', data: novoPedido });
    } catch (error) {
        console.error('Erro ao adicionar Pedido:', error);
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'ID já cadastrado' });
        }
        res.status(500).json({ error: 'Erro ao adicionar Pedido' });
    }
};

export const atualizarPedido = async (req, res) => {
    try {
        const { idPedido } = req.params;
        // A validação agora é feita pelo middleware
        const updated = await pedidoService.update(idPedido, req.body);
        if (!updated) {
            return res.status(404).json({ error: 'Pedido não encontrado' });
        }
        res.status(200).json({ message: 'Pedido atualizado com sucesso' });
    } catch (error) {
        console.error('Erro ao atualizar pedido:', error);
        res.status(500).json({ error: 'Erro ao atualizar pedido' });
    }
};

export const deletarPedido = async (req, res) => {
    try {
        const { idPedido } = req.params
        const deleted = await pedidoService.remove(idPedido);
        if (!deleted) {
            return res.status(404).json({ error: 'Pedido não encontrado' });
        }
        res.status(200).json({ message: 'Pedido deletado com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar pedido', error);
        res.status(500).json({ error: 'Erro ao deletar Pedido' });
    }
};