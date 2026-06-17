const express = require('express');
const router = express.Router();
const livrosController = require('../controllers/livrosController');

router.get('/', livrosController.listarLivros);
router.post('/', livrosController.cadastrarLivro);
router.get('/:isbn', livrosController.buscarLivroISBN);

module.exports = router;
