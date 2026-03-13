import { json } from 'express';
import * as produtoservice from '../services/produtoservice.js';
import joi from 'joi'

export const produtoCreateSchema = joi.object({
    nome: joi.string().required().max(30),
    cor: joi.string().required(),
    tamanho: joi.string().required(),
    imagem: joi.string().allow(''),
    valor: joi.number().positive().required(),
});

export const produtoUpdateSchema = joi.object({
    nome: joi.string().max(30),
    tipo: joi.string(),
    cor: joi.string(),
    tamanho:joi.string(),
    imagem: joi.string().allow(''),
    valor: joi.number().positive(),
}).min(1);

export const listarProduto = async (req, res) => {
    try {
        const { minValor, maxValor, nome, id, tamanho, cor } = req.query;
        //passamos todos os filtros para o serviço
        const produtos = await produtoservice.findAll(minValor, maxValor, nome, id, tamanho, cor)

        if (produtos.length === 0) {
            return res.status(404).json({ message: "Nenhum produto encontrado com esses filtros" });
        }
        res.json(produtos);
    } catch (error) {
        console.error('Erro ao buscar produtos', error);
        res.status(500).json({ error: 'Erro interno do Servidor' })
    }
};

export const adicionarProduto = async (req, res) => {
    try {
        const novoProduto = await produtoservice.create(req.body);
        res.status(201).json({ message: 'Produto adicionado com sucesso', data: novoProduto });
    } catch (error) {
        console.error('Erro ao adicionar Produto:', error);
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'ID já cadastrado' });
        }
        res.status(500).json({ error: 'Erro ao adicionar produto' });
    }
};


export const atualizarProduto = async (req, res) => {
    try {
        const { idProduto } = req.params;
        // A validação agora é feita pelo middleware
        const updated = await produtoservice.update(idProduto, req.body);
        if (!updated) {
            return res.status(404).json({ error: 'Produto não encontrado' });
        }
        res.status(200).json({ message: 'Produto atualizado com sucesso' });
    } catch (error) {
        console.error('Erro ao atualizar produto:', error);
        res.status(500).json({ error: 'Erro ao atualizar produto' });
    }
};

export const deletarProduto = async (req, res) => {
    try {
        const { idProduto } = req.params
        const deleted = await produtoservice.remove(idProduto);
        if (!deleted) {
            return res.status(404).json({ error: 'Produto não encontrado' });
        }
        res.status(200).json({ message: 'Produto deletado com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar produto', error);
        res.status(500).json({ error: 'Erro ao deletar Produto' });
    }
};