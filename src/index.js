import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'

import clienteRoutes from './routes/clienteRoutes.js'
import produtoRoutes from './routes/produtoRoutes.js'
import pedidoRoutes from './routes/pedidoRoutes.js'
import authRoutes from './routes/authRoutes.js'
import compraRoutes from './routes/compraRoutes.js'
import itemPedidoRoutes from './routes/itemPedidoRoutes.js'


const _filename = fileURLToPath(import.meta.url)
const _dirname = path.dirname(_filename)
const corsOptions = {
    origin: ['http://localhost:3333', 'https://meudominio.com'],
    methods: 'GET, POST, PUT, PATCH, DELETE',
    credentials: true,
};

const app = express()

app.use(helmet());
app.use(cors(corsOptions));
app.use(morgan('dev'));
app.use(express.json());

app.use(express.static(path.join(_dirname, '..', 'public')));

app.get('/' , (request, response) => {

    response.sendFile(path.join(_dirname, '..', 'pages', 'home.html'));
})

const apiPrefix = '/apiprojeto';

//Rotas gerais da API
app.use(`${apiPrefix}/login`, authRoutes);
app.use(`${apiPrefix}/clientes`, clienteRoutes);
app.use(`${apiPrefix}/produtos`, produtoRoutes);
app.use(`${apiPrefix}/pedidos`, pedidoRoutes);
app.use(`${apiPrefix}/compras`, compraRoutes);
app.use(`${apiPrefix}/itempedidos`, itemPedidoRoutes);
// app.use(`${apiPrefix}/login`, authRoutes);



app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('algo deu errado no Servidor')
})

const PORTA = process.env.PORT || 3333;
app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`)
});