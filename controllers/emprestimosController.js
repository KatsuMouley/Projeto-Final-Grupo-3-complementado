const emprestimosService = require('../services/emprestimosService');

const realizarEmprestimo = (req, res) => {
  try {
    const emprestimo = emprestimosService.realizarEmprestimo(req.body);
    res.status(201).json(emprestimo);
  } catch (erro) {
    res.status(400).json({ mensagem: erro.message });
  }
};

const devolverLivro = (req, res) => {
  try {
    const resultado = emprestimosService.devolverLivro(req.params.id);
    res.json(resultado);
  } catch (erro) {
    res.status(404).json({ mensagem: erro.message });
  }
};

const listarAtrasados = (req, res) => {
  const atrasados = emprestimosService.listarAtrasados();
  res.json(atrasados);
};

module.exports = { realizarEmprestimo, devolverLivro, listarAtrasados };
