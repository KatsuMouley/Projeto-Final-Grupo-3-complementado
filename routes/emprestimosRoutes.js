const express = require('express');
const router = express.Router();
const emprestimosController = require('../controllers/emprestimosController');

router.post('/', emprestimosController.realizarEmprestimo);
router.put('/:id/devolver', emprestimosController.devolverLivro);
router.get('/atrasados', emprestimosController.listarAtrasados);

module.exports = router;
