/**
 * ROTAS: LIVROS
 * Define os caminhos HTTP para o cadastro de livros.
 */

const { Router } = require('express');
const LivroController = require('../controllers/LivroController');

const routes = Router();

routes.get('/livros', LivroController.index);
routes.get('/livros/:id', LivroController.show);
routes.post('/livros', LivroController.store);
routes.put('/livros/:id', LivroController.update);
routes.delete('/livros/:id', LivroController.destroy);

module.exports = routes;
