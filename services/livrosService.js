const axios = require('axios');
const { livros } = require('../data/banco');

const listarLivros = () => livros;

const buscarLivroISBN = (isbn) => {
  return livros.find(livro => livro.isbn === isbn) || null;
};

const cadastrarLivro = async (dados) => {
  const { isbn, titulo: tituloManual, autor: autorManual } = dados;

  let titulo = tituloManual || 'Título não encontrado';
  let autor = autorManual || 'Autor desconhecido';
  let capa = null;

  try {
    const response = await axios.get(
      `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`
    );

    const dadosAPI = response.data[`ISBN:${isbn}`];

    if (dadosAPI) {
      titulo = dadosAPI.title || titulo;
      autor = dadosAPI.authors?.[0]?.name || autor;
      capa = dadosAPI.cover?.large || dadosAPI.cover?.medium || null;
    }
  } catch (err) {
    // fallback para dados manuais já definidos acima
  }

  const livro = {
    id: livros.length + 1,
    isbn,
    titulo,
    autor,
    capa,
    disponivel: true
  };

  livros.push(livro);
  return livro;
};

module.exports = { listarLivros, buscarLivroISBN, cadastrarLivro };
