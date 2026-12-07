/**
 * CONTROLLER: EmprestimoController
 * Controla as requisições relacionadas aos empréstimos.
 */

const Emprestimo = require('../models/Emprestimo');
const Livro = require('../models/Livro');
const Autor = require('../models/Autor');

const incluirLivroEAutor = [
    {
        model: Livro,
        as: 'livro',
        attributes: ['id', 'titulo', 'autorId'],
        include: [{ model: Autor, as: 'autor', attributes: ['id', 'nome'] }],
    },
];

module.exports = {

    // GET /emprestimos - lista empréstimos, livros e autores
    async index(req, res) {
        try {
            const emprestimos = await Emprestimo.findAll({
                include: incluirLivroEAutor,
                order: [['id', 'DESC']],
            });

            return res.status(200).json(emprestimos);
        } catch (erro) {
            return res.status(500).json({ mensagem: 'Erro ao listar empréstimos.' });
        }
    },

    // GET /emprestimos/:id - busca um empréstimo pelo ID
    async show(req, res) {
        try {
            const emprestimo = await Emprestimo.findByPk(req.params.id, {
                include: incluirLivroEAutor,
            });

            if (!emprestimo) {
                return res.status(404).json({ mensagem: 'Empréstimo não encontrado.' });
            }

            return res.status(200).json(emprestimo);
        } catch (erro) {
            return res.status(500).json({ mensagem: 'Erro ao buscar empréstimo.' });
        }
    },

    // POST /emprestimos - registra um empréstimo
    async store(req, res) {
        try {
            const { nomeLeitor, livroId, dataEmprestimo, dataDevolucao, status } = req.body;

            if (!nomeLeitor || !nomeLeitor.trim() || !livroId || !dataEmprestimo) {
                return res.status(400).json({ mensagem: 'Leitor, livro e data do empréstimo são obrigatórios.' });
            }

            const livro = await Livro.findByPk(livroId);

            if (!livro) {
                return res.status(404).json({ mensagem: 'Livro informado não encontrado.' });
            }

            const emprestimo = await Emprestimo.create({
                nomeLeitor: nomeLeitor.trim(),
                livroId: Number(livroId),
                dataEmprestimo,
                dataDevolucao: dataDevolucao || null,
                status: status || 'Em andamento',
            });

            const emprestimoCompleto = await Emprestimo.findByPk(emprestimo.id, {
                include: incluirLivroEAutor,
            });

            return res.status(201).json(emprestimoCompleto);
        } catch (erro) {
            return res.status(400).json({ mensagem: 'Não foi possível cadastrar o empréstimo. Verifique os dados.' });
        }
    },

    // PUT /emprestimos/:id - atualiza um empréstimo
    async update(req, res) {
        try {
            const emprestimo = await Emprestimo.findByPk(req.params.id);

            if (!emprestimo) {
                return res.status(404).json({ mensagem: 'Empréstimo não encontrado.' });
            }

            const { nomeLeitor, livroId, dataEmprestimo, dataDevolucao, status } = req.body;

            if (!nomeLeitor || !nomeLeitor.trim() || !livroId || !dataEmprestimo) {
                return res.status(400).json({ mensagem: 'Leitor, livro e data do empréstimo são obrigatórios.' });
            }

            const livro = await Livro.findByPk(livroId);

            if (!livro) {
                return res.status(404).json({ mensagem: 'Livro informado não encontrado.' });
            }

            await emprestimo.update({
                nomeLeitor: nomeLeitor.trim(),
                livroId: Number(livroId),
                dataEmprestimo,
                dataDevolucao: dataDevolucao || null,
                status: status || 'Em andamento',
            });

            const emprestimoAtualizado = await Emprestimo.findByPk(emprestimo.id, {
                include: incluirLivroEAutor,
            });

            return res.status(200).json(emprestimoAtualizado);
        } catch (erro) {
            return res.status(400).json({ mensagem: 'Não foi possível atualizar o empréstimo. Verifique os dados.' });
        }
    },

    // DELETE /emprestimos/:id - exclui um empréstimo
    async destroy(req, res) {
        try {
            const emprestimo = await Emprestimo.findByPk(req.params.id);

            if (!emprestimo) {
                return res.status(404).json({ mensagem: 'Empréstimo não encontrado.' });
            }

            await emprestimo.destroy();
            return res.status(200).json({ mensagem: 'Empréstimo excluído com sucesso.' });
        } catch (erro) {
            return res.status(500).json({ mensagem: 'Erro ao excluir empréstimo.' });
        }
    },
};
