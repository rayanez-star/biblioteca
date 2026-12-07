/**
 * MODEL: Livro
 * Representa os livros disponíveis no acervo.
 * Cada livro pertence a um autor.
 */

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Livro = sequelize.define('Livro', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },

    titulo: {
        type: DataTypes.STRING(150),
        allowNull: false,
    },

    ano: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },

    isbn: {
        type: DataTypes.STRING(30),
        allowNull: true,
    },

    autorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: 'livros',
});

module.exports = Livro;
