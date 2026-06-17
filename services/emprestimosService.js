const { livros, emprestimos } = require('../data/banco');

const calcularMulta = (dias) => {
  if (dias <= 0) return 0;

  let multa = 0;

  if (dias >= 1 && dias <= 3) {
    multa = dias * 1;
  } else if (dias >= 4 && dias <= 7) {
    multa = dias * 2;
  } else if (dias > 7) {
    multa = dias * 3;
  }

  return multa > 30 ? 30 : multa;
};

const realizarEmprestimo = ({ livroId, usuario }) => {
  const livro = livros.find(l => l.id == livroId);

  if (!livro || !livro.disponivel) {
    throw new Error('Livro indisponível');
  }

  livro.disponivel = false;

  const dataEmprestimo = new Date();
  const dataDevolucao = new Date(dataEmprestimo);
  dataDevolucao.setDate(dataDevolucao.getDate() + 7); // prazo padrão: 7 dias

  const emprestimo = {
    id: emprestimos.length + 1,
    livroId: Number(livroId),
    usuario,
    dataEmprestimo,
    dataDevolucao,
    multa: 0,
    devolvido: false
  };

  emprestimos.push(emprestimo);
  return emprestimo;
};

const devolverLivro = (id) => {
  const emprestimo = emprestimos.find(e => e.id == id && !e.devolvido);

  if (!emprestimo) {
    throw new Error('Empréstimo não encontrado');
  }

  const hoje = new Date();
  const prazo = new Date(emprestimo.dataDevolucao);
  const diffMs = hoje - prazo;
  const diasAtraso = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));

  const multa = calcularMulta(diasAtraso);

  emprestimo.devolvido = true;
  emprestimo.multa = multa;

  const livro = livros.find(l => l.id == emprestimo.livroId);
  if (livro) livro.disponivel = true;

  return {
    status: 'aceito',
    mensagem: `Multa de R$${multa.toFixed(2)} registrada`,
    diasAtraso,
    multa
  };
};

const listarAtrasados = () => {
  const hoje = new Date();
  return emprestimos.filter(e => !e.devolvido && new Date(e.dataDevolucao) < hoje);
};

module.exports = { calcularMulta, realizarEmprestimo, devolverLivro, listarAtrasados };
