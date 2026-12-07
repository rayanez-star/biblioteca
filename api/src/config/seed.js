/**
 * CARGA INICIAL DE DADOS
 * Cria alguns registros de exemplo somente quando o banco está vazio.
 */

const Autor = require('../models/Autor');
const Livro = require('../models/Livro');
const Emprestimo = require('../models/Emprestimo');

async function criarDadosIniciais() {
    const quantidadeAutores = await Autor.count();

    if (quantidadeAutores > 0) {
        return;
    }

    const autora1 = await Autor.create({
        nome: 'Machado de Assis',
        nacionalidade: 'Brasileira',
    });

    const autora2 = await Autor.create({
        nome: 'Clarice Lispector',
        nacionalidade: 'Brasileira',
    });

    const autora3 = await Autor.create({
        nome: 'Antoine de Saint-Exupéry',
        nacionalidade: 'Francesa',
    });

    const livro1 = await Livro.create({
        titulo: 'Dom Casmurro',
        ano: 1899,
        isbn: '978-85-01-00001-1',
        autorId: autora1.id,
    });

    await Livro.create({
        titulo: 'Memórias Póstumas de Brás Cubas',
        ano: 1881,
        isbn: '978-85-01-00002-8',
        autorId: autora1.id,
    });

    await Livro.create({
        titulo: 'A Hora da Estrela',
        ano: 1977,
        isbn: '978-85-01-00003-5',
        autorId: autora2.id,
    });

    await Livro.create({
        titulo: 'O Pequeno Príncipe',
        ano: 1943,
        isbn: '978-85-01-00004-2',
        autorId: autora3.id,
    });

    await Emprestimo.create({
        nomeLeitor: 'Ana Silva',
        livroId: livro1.id,
        dataEmprestimo: '2026-12-01',
        dataDevolucao: null,
        status: 'Em andamento',
    });

    console.log('Dados iniciais da biblioteca cadastrados.');
}

module.exports = criarDadosIniciais;
