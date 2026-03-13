import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import * as clienteService from '../services/clienteService.js'
export const login = async (req, res) => {
    const{cpf, senha} = req.body;
    try{
        const cliente = await clienteService.findByCpf (cpf);
        if (!cliente) {
            return res.status(401).json({ message: "Credenciais Invalidas" });
        }

        const senhaValida = await bcrypt.compare(senha, cliente.senha);
        if (!senhaValida) {
            return res.status(401).json({message: "Credencias invalidas"});
        }

        const payload = {cpf: cliente.cpf, email: cliente.email};

        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: '1h'
        });

        res.json({ message: "login bem_sucedido", token:token});
    } catch (error) {
        console.error(error);
        res.status(500).json({message: "Erro interno no Servidor"});
    }
};