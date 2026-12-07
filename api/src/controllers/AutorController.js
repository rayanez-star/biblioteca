/**
 * CONTROLLER: AutorController
 * Controla as requisições relacionadas aos autores.
 */

const Autor = require('../models/Autor');

module.exports = {

    // GET /autores - lista todos os autores
    async index(req, res) {
        try {
            const autores = await Autor.findAll({ order: [['nome', 'ASC']] });
            return res.status(200).json(autores);
        } catch (erro) {
            return res.status(500).json({ mensagem: 'Erro ao listar autores.' });
        }
    },

    // GET /autores/:id - busca um autor pelo ID
    async show(req, res) {
        try {
            const autor = await Autor.findByPk(req.params.id);

            if (!autor) {
                return res.status(404).json({ mensagem: 'Autor não encontrado.' });
            }

            return res.status(200).json(autor);
        } catch (erro) {
            return res.status(500).json({ mensagem: 'Erro ao buscar autor.' });
        }
    },

    // POST /autores - cadastra um autor
    async store(req, res) {
        try {
            const { nome, nacionalidade } = req.body;

            if (!nome || !nome.trim()) {
                return res.status(400).json({ mensagem: 'O nome do autor é obrigatório.' });
            }

            const autor = await Autor.create({
                nome: nome.trim(),
                nacionalidade: nacionalidade || null,
            });

            return res.status(201).json(autor);
        } catch (erro) {
            return res.status(500).json({ mensagem: 'Erro ao cadastrar autor.' });
        }
    },

    // PUT /autores/:id - atualiza um autor
    async update(req, res) {
        try {
            const autor = await Autor.findByPk(req.params.id);

            if (!autor) {
                return res.status(404).json({ mensagem: 'Autor não encontrado.' });
            }

            const { nome, nacionalidade } = req.body;

            if (!nome || !nome.trim()) {
                return res.status(400).json({ mensagem: 'O nome do autor é obrigatório.' });
            }

            await autor.update({
                nome: nome.trim(),
                nacionalidade: nacionalidade || null,
            });

            return res.status(200).json(autor);
        } catch (erro) {
            return res.status(500).json({ mensagem: 'Erro ao atualizar autor.' });
        }
    },

    // DELETE /autores/:id - exclui um autor se não possuir livros relacionados
    async destroy(req, res) {
        try {
            const autor = await Autor.findByPk(req.params.id);

            if (!autor) {
                return res.status(404).json({ mensagem: 'Autor não encontrado.' });
            }

            await autor.destroy();
            return res.status(200).json({ mensagem: 'Autor excluído com sucesso.' });
        } catch (erro) {
            return res.status(400).json({
                mensagem: 'Não foi possível excluir. Primeiro remova ou reassocie os livros deste autor.',
            });
        }
    },
};
