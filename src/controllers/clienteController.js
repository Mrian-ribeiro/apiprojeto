import * as clienteService from '../services/clienteService.js'
import Joi from 'joi';

export const clienteCreateSchema = Joi.object({
    cpf: Joi.string().length(11).required(),
    nome: Joi.string().required().max(50),
    endereco: Joi.string().required().max(60),
    bairro: Joi.string().max(30).allow(''),
    cidade: Joi.string().max(30).allow(''),
    cep: Joi.string().required(),
    telefone: Joi.string().required(),
    email: Joi.string().email().required(),
    senha: Joi.string().min(6).required(),
});

export const clienteUpdateSchema = Joi.object({
    nome: Joi.string().max(50),
    endereco: Joi.string().max(60),
    bairro: Joi.string().max(30).allow(''),
    cidade: Joi.string().max(30).allow(''),
    cep: Joi.string(),
    telefone: Joi.string(),
    email: Joi.string().email(),
    senha: Joi.string().min(6),
}).min(1)

export const listarClientes = async (req, res) => {
    try {
        const clientes = await clienteService.findAll();
        res.status(200).json(clientes);
    } catch (error) {
        console.error('Erro ao buscar clientes:', error);
        res.status(500).json({ error: 'Erro interno no Servidor' });
    }
};

export const listarClienteCpf = async (req, res) => {
    try {
        const { cpf } = req.params;
        const cliente = await clienteService.findByCpf(cpf);
        if (!cliente) {
            return res.status(404).json({ error: 'Cliente não encontrado' });
        }
        res.status(200).json(cliente);
    } catch (error) {
        console.error('Erro ao buscar cliente:', error);
        res.status(500).json({ error: 'Erro interno do Servidor' });
    }
};

export const adicionarCliente = async (req, res) => {
    try {
        const novoCliente = await clienteService.create(req.body);
        res.status(201).json({ message: 'Cliente adicionado com sucesso', data: novoCliente });
    } catch (error) {
        console.error('Erro ao adicionar cliente:', error);
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'CPF já cadastrado' });
        }
        res.status(500).json({ error: 'Erro ao adicionar cliente' }
        );
    }
};

export const atualizarCliente = async (req, res) => {
    try {
        const { cpf } = req.params;
        const updated = await clienteService.update(cpf, req.body);
        if (!updated) {
            return res.status(404).json({ error: 'Cliente não encontrado' });
        }
        res.status(200).json({ message: 'Cliente atualizado com sucesso' });
    } catch (error) {
        console.error('Erro ao atualizar cliente:', error);
        res.status(500).json({ error: 'Erro ao atualizar cliente' });
    }
};

export const deletarCliente = async (req, res) => {
    try {
        const { cpf } = req.params
        const deleted = await clienteService.remove(cpf);
        if (!deleted) {
            return res.status(404).json({ error: 'Cliente não encontrado' });
        }
        res.status(200).json({ message: 'Cliente deletado com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar cliente', error);
        res.status(500).json({ error: 'Erro ao deletar cliente' });
    }
};