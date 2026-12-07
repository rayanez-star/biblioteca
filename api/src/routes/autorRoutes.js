/**
 * ROTAS: AUTORES
 * Define os caminhos HTTP para o cadastro de autores.
 */

const { Router } = require('express');
const AutorController = require('../controllers/AutorController');

const routes = Router();

routes.get('/autores', AutorController.index);
routes.get('/autores/:id', AutorController.show);
routes.post('/autores', AutorController.store);
routes.put('/autores/:id', AutorController.update);
routes.delete('/autores/:id', AutorController.destroy);

module.exports = routes;
