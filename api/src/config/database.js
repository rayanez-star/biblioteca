/**
 * CONFIGURAÇÃO DO BANCO DE DADOS (database.js)
 *
 * Utilizamos Sequelize com SQLite para que o projeto funcione localmente
 * sem precisar configurar usuário, senha ou iniciar um servidor MariaDB.
 * O arquivo biblioteca.sqlite será criado automaticamente dentro da pasta api.
 */

const path = require('path');
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../biblioteca.sqlite'),
    logging: false,
    define: {
        timestamps: false,
    },
});

module.exports = sequelize;
