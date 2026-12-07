/**
 * ROTAS: EMPRÉSTIMOS
 * Define os caminhos HTTP para o cadastro de empréstimos.
 */

const { Router } = require('express');
const EmprestimoController = require('../controllers/EmprestimoController');

const routes = Router();

routes.get('/emprestimos', EmprestimoController.index);
routes.get('/emprestimos/:id', EmprestimoController.show);
routes.post('/emprestimos', EmprestimoController.store);
routes.put('/emprestimos/:id', EmprestimoController.update);
routes.delete('/emprestimos/:id', EmprestimoController.destroy);

module.exports = routes;
