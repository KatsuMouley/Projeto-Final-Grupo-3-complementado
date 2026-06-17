const express = require('express');

const livrosRoutes = require('./routes/livrosRoutes');
const emprestimosRoutes = require('./routes/emprestimosRoutes');
const eventosRoutes = require('./routes/eventosRoutes');

const app = express();

app.use(express.json());

app.use('/livros', livrosRoutes);
app.use('/emprestimos', emprestimosRoutes);
app.use('/eventos', eventosRoutes);

const PORT = 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}

module.exports = app;
