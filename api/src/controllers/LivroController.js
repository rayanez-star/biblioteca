/**
 * CONTROLLER: LivroController
 * Controla as requisições relacionadas aos livros.
 */

const Livro = require('../models/Livro');
const Autor = require('../models/Autor');

module.exports = {

    // GET /livros - lista os livros e seus autores
    async index(req, res) {
        try {
            const livros = await Livro.findAll({
                include: [{ model: Autor, as: 'autor', attributes: ['id', 'nome'] }],
                order: [['titulo', 'ASC']],
            });

            return res.status(200).json(livros);
        } catch (erro) {
            return res.status(500).json({ mensagem: 'Erro ao listar livros.' });
        }
    },

    // GET /livros/:id - busca um livro pelo ID
    async show(req, res) {
        try {
            const livro = await Livro.findByPk(req.params.id, {
                include: [{ model: Autor, as: 'autor', attributes: ['id', 'nome'] }],
            });

            if (!livro) {
                return res.status(404).json({ mensagem: 'Livro não encontrado.' });
            }

            return res.status(200).json(livro);
        } catch (erro) {
            return res.status(500).json({ mensagem: 'Erro ao buscar livro.' });
        }
    },

    // POST /livros - cadastra um livro
    async store(req, res) {
        try {
            const { titulo, ano, isbn, autorId } = req.body;

            if (!titulo || !titulo.trim() || !ano || !autorId) {
                return res.status(400).json({ mensagem: 'Título, ano e autor são obrigatórios.' });
            }

            const autor = await Autor.findByPk(autorId);

            if (!autor) {
                return res.status(404).json({ mensagem: 'Autor informado não encontrado.' });
            }

            const livro = await Livro.create({
                titulo: titulo.trim(),
                ano: Number(ano),
                isbn: isbn || null,
                autorId: Number(autorId),
            });

            const livroComAutor = await Livro.findByPk(livro.id, {
                include: [{ model: Autor, as: 'autor', attributes: ['id', 'nome'] }],
            });

            return res.status(201).json(livroComAutor);
        } catch (erro) {
            return res.status(400).json({ mensagem: 'Não foi possível cadastrar o livro. Verifique os dados.' });
        }
    },

    // PUT /livros/:id - atualiza um livro
    async update(req, res) {
        try {
            const livro = await Livro.findByPk(req.params.id);

            if (!livro) {
                return res.status(404).json({ mensagem: 'Livro não encontrado.' });
            }

            const { titulo, ano, isbn, autorId } = req.body;

            if (!titulo || !titulo.trim() || !ano || !autorId) {
                return res.status(400).json({ mensagem: 'Título, ano e autor são obrigatórios.' });
            }

            const autor = await Autor.findByPk(autorId);

            if (!autor) {
                return res.status(404).json({ mensagem: 'Autor informado não encontrado.' });
            }

            await livro.update({
                titulo: titulo.trim(),
                ano: Number(ano),
                isbn: isbn || null,
                autorId: Number(autorId),
            });

            const livroAtualizado = await Livro.findByPk(livro.id, {
                include: [{ model: Autor, as: 'autor', attributes: ['id', 'nome'] }],
            });

            return res.status(200).json(livroAtualizado);
        } catch (erro) {
            return res.status(400).json({ mensagem: 'Não foi possível atualizar o livro. Verifique os dados.' });
        }
    },

    // DELETE /livros/:id - exclui um livro se não possuir empréstimos
    async destroy(req, res) {
        try {
            const livro = await Livro.findByPk(req.params.id);

            if (!livro) {
                return res.status(404).json({ mensagem: 'Livro não encontrado.' });
            }

            await livro.destroy();
            return res.status(200).json({ mensagem: 'Livro excluído com sucesso.' });
        } catch (erro) {
            return res.status(400).json({
                mensagem: 'Não foi possível excluir. Este livro possui empréstimos cadastrados.',
            });
        }
    },
};
