/**
 * ============================================================================
 * BIBLIOTECA API - PONTO DE ENTRADA DA APLICAÇÃO
 * ============================================================================
 * 1. Cria o servidor Express.
 * 2. Configura os middlewares CORS e JSON.
 * 3. Registra as rotas de autores, livros e empréstimos.
 * 4. Configura os relacionamentos do Sequelize.
 * 5. Conecta ao banco, cria as tabelas e carrega dados de exemplo.
 * ============================================================================
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const sequelize = require('./src/config/database');

// Importação dos Models
const Autor = require('./src/models/Autor');
const Livro = require('./src/models/Livro');
const Emprestimo = require('./src/models/Emprestimo');

// Importação das rotas
const autorRoutes = require('./src/routes/autorRoutes');
const livroRoutes = require('./src/routes/livroRoutes');
const emprestimoRoutes = require('./src/routes/emprestimoRoutes');

const criarDadosIniciais = require('./src/config/seed');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globais
app.use(cors());
app.use(express.json());

// Relacionamentos entre as tabelas
Autor.hasMany(Livro, {
    foreignKey: 'autorId',
    as: 'livros',
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
});

Livro.belongsTo(Autor, {
    foreignKey: 'autorId',
    as: 'autor',
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
});

Livro.hasMany(Emprestimo, {
    foreignKey: 'livroId',
    as: 'emprestimos',
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
});

Emprestimo.belongsTo(Livro, {
    foreignKey: 'livroId',
    as: 'livro',
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
});

// Rota inicial para verificar se a API está funcionando
app.get('/', (req, res) => {
    return res.status(200).json({ mensagem: 'API da Biblioteca está funcionando!' });
});

// Registro das rotas da API
app.use('/api', autorRoutes);
app.use('/api', livroRoutes);
app.use('/api', emprestimoRoutes);

// Tratamento para rotas que não existem
app.use((req, res) => {
    return res.status(404).json({ mensagem: 'Rota não encontrada.' });
});

// Conexão, criação das tabelas e inicialização do servidor
async function iniciarServidor() {
    try {
        await sequelize.authenticate();
        console.log('Banco SQLite conectado com sucesso.');

        // Cria as tabelas e respeita as relações entre as entidades.
        await sequelize.sync();

        // Insere dados de teste somente na primeira inicialização.
        await criarDadosIniciais();

        app.listen(PORT, () => {
            console.log(`API rodando em http://localhost:${PORT}`);
        });
    } catch (erro) {
        console.error('Não foi possível iniciar a API. Verifique as dependências:', erro.message);
        process.exit(1);
    }
}

iniciarServidor();
