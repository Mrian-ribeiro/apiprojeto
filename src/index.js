import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import { request } from 'http'

import clienteRoutes from './routes/clienteRoutes.js'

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

const apiPrefix = '/api';

//Rotas gerais da API


app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('algo deu errado no Servidor')
})

const PORTA = process.env.PORT || 3333;
app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`)
})