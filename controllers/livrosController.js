const livrosService = require('../services/livrosService');

const listarLivros = (req, res) => {
  res.json(livrosService.listarLivros());
};

const cadastrarLivro = async (req, res) => {
  try {
    const livro = await livrosService.cadastrarLivro(req.body);
    res.status(201).json(livro);
  } catch (erro) {
    res.status(500).json({ mensagem: erro.message });
  }
};

const buscarLivroISBN = (req, res) => {
  const livro = livrosService.buscarLivroISBN(req.params.isbn);

  if (!livro) {
    return res.status(404).json({ mensagem: 'Livro não encontrado' });
  }

  res.json(livro);
};

module.exports = { listarLivros, cadastrarLivro, buscarLivroISBN };
