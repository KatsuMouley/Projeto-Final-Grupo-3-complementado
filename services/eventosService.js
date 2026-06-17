const { calcularMulta } = require('./emprestimosService');

const processarDevolucaoAtrasada = ({ emprestimoId, usuario, diasAtraso, multa }) => {
  // Se a multa não vier no body, recalcula
  const multaFinal = multa !== undefined ? multa : calcularMulta(diasAtraso);

  return {
    status: 'aceito',
    mensagem: `Multa de R$${Number(multaFinal).toFixed(2)} registrada`
  };
};

module.exports = { processarDevolucaoAtrasada };
