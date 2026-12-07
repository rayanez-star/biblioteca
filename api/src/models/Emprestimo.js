/**
 * MODEL: Emprestimo
 * Registra os empréstimos de livros realizados pelos leitores.
 * Cada empréstimo está relacionado a um livro.
 */

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Emprestimo = sequelize.define('Emprestimo', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },

    nomeLeitor: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },

    dataEmprestimo: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },

    dataDevolucao: {
        type: DataTypes.DATEONLY,
        allowNull: true,
    },

    status: {
        type: DataTypes.STRING(30),
        allowNull: false,
        defaultValue: 'Em andamento',
    },

    livroId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: 'emprestimos',
});

module.exports = Emprestimo;
