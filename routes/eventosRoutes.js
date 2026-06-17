const express = require('express');
const router = express.Router();
const eventosController = require('../controllers/eventosController');

router.post('/devolucao-atrasada', eventosController.devolucaoAtrasada);

module.exports = router;
