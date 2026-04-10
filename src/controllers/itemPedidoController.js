import * as itemPedidoService from '../services/itemPedidoService.js';
import joi from 'joi';

export const itemPedidoCreateSchema = joi.object({
    qtdeItens: joi.string().required(),
    valorParcial: joi.number().required(),
    idProduto: joi.string().required(),
    idPedido: joi.string().required(),
});

export const itemPedidoUpdateSchema = joi.object({
    qtdeItens: joi.string(),
    valorParcial: joi.number(), 
    idProduto: joi.string(),
    idPedido: joi.string(),
}).min(1);  

export const listarItemPedido = async (req, res) => {
    try {
        const itemPedidos = await itemPedidoService.listarTodos();
        res.json(itemPedidos);
    } catch (error) {
        console.error('Erro ao buscar itens do pedido:', error);
        res.status(500).json({ error: 'Erro interno no servidor' });
    }
};

export const listarItemPedidoPorIdItem = async (req, res) => {
    try {
        const { idItem } = req.params;
        const itemPedidos = await itemPedidoService.listarporidItem(idItem);
        res.json(itemPedidos);
    } catch (error) {
        console.error('Erro ao buscar itens do pedido:', error);
        res.status(500).json({ error: 'Erro interno no servidor' });
    }
};

export const adicionarItemPedido = async (req, res) => {
    try {
        const novoItemPedido = await itemPedidoService.create(req.body);
        res.status(201).json({ message: 'Item do pedido adicionado com sucesso', item: novoItemPedido });
    } catch (error) {
        console.error('Erro ao adicionar item ao pedido:', error);
        res.status(500).json({ error: 'Erro interno no servidor' });
    }
};

export const atualizarItemPedido = async (req, res) => {
    try {
        const { idItem } = req.params;
        const updated = await itemPedidoService.update(idItem, req.body)
       if (!updated) {
            return res.status(404).json({ error: 'Item do pedido não encontrado' });
        }
        res.status(200).json({ message: 'Item do pedido atualizado com sucesso' });
    } catch (error) {
        console.error('Erro ao atualizar item do pedido:', error);
        res.status(500).json({ error: 'Erro interno no servidor' });
    }
};

export const deletarItemPedido = async (req, res) => {
    try {
        const { idItem } = req.params;
        const deleted = await itemPedidoService.remove(idItem);
        if (!deleted) {
            return res.status(404).json({ error: 'Item do pedido não encontrado' });
        }
        res.status(200).json({ message: 'Item do pedido deletado com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar item do pedido:', error);
        res.status(500).json({ error: 'Erro interno no servidor' });
    }
};

