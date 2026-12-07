/**
 * MODEL: Autor
 * Representa os autores cadastrados na biblioteca.
 * Um autor pode possuir vários livros.
 */

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Autor = sequelize.define('Autor', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },

    nome: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },

    nacionalidade: {
        type: DataTypes.STRING(60),
        allowNull: true,
    },
}, {
    tableName: 'autores',
});

module.exports = Autor;
