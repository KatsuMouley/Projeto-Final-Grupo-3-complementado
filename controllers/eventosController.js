const eventosService = require('../services/eventosService');

const devolucaoAtrasada = (req, res) => {
  try {
    const resultado = eventosService.processarDevolucaoAtrasada(req.body);
    res.status(202).json(resultado);
  } catch (erro) {
    res.status(400).json({ mensagem: erro.message });
  }
};

module.exports = { devolucaoAtrasada };
