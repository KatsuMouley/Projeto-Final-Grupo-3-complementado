const request = require('supertest');
const app = require('../app');
const { livros, emprestimos } = require('../data/banco');
const { calcularMulta, realizarEmprestimo } = require('../services/emprestimosService');

// Limpa o banco antes de cada teste
beforeEach(() => {
  livros.length = 0;
  emprestimos.length = 0;
});

// ─── Jest #1 ─ Multa progressiva ───────────────────────────────────────────
describe('calcularMulta', () => {
  test('1–3 dias: R$1/dia', () => {
    expect(calcularMulta(1)).toBe(1);
    expect(calcularMulta(2)).toBe(2);
    expect(calcularMulta(3)).toBe(3);
  });

  test('4–7 dias: R$2/dia', () => {
    expect(calcularMulta(4)).toBe(8);
    expect(calcularMulta(5)).toBe(10);
    expect(calcularMulta(7)).toBe(14);
  });

  test('+7 dias: R$3/dia', () => {
    expect(calcularMulta(8)).toBe(24);
    expect(calcularMulta(10)).toBe(30);
  });

  test('teto de R$30', () => {
    expect(calcularMulta(15)).toBe(30);
    expect(calcularMulta(100)).toBe(30);
  });

  test('0 dias: sem multa', () => {
    expect(calcularMulta(0)).toBe(0);
  });
});

// ─── Jest #2 ─ Bloquear empréstimo de livro indisponível ───────────────────
describe('realizarEmprestimo', () => {
  test('lança erro ao emprestar livro indisponível', () => {
    livros.push({ id: 1, isbn: '123', titulo: 'Livro Teste', autor: 'Autor', disponivel: false });

    expect(() => realizarEmprestimo({ livroId: 1, usuario: 'João' }))
      .toThrow('Livro indisponível');
  });

  test('lança erro quando livro não existe', () => {
    expect(() => realizarEmprestimo({ livroId: 99, usuario: 'João' }))
      .toThrow('Livro indisponível');
  });

  test('realiza empréstimo com sucesso quando livro disponível', () => {
    livros.push({ id: 1, isbn: '123', titulo: 'Livro Teste', autor: 'Autor', disponivel: true });

    const emp = realizarEmprestimo({ livroId: 1, usuario: 'Maria' });

    expect(emp.livroId).toBe(1);
    expect(emp.usuario).toBe('Maria');
    expect(emp.devolvido).toBe(false);
    expect(livros[0].disponivel).toBe(false);
  });
});

// ─── Supertest ─ GET /emprestimos/atrasados retorna 200 com array ───────────
describe('GET /emprestimos/atrasados', () => {
  test('retorna 200 com array', async () => {
    const res = await request(app).get('/emprestimos/atrasados');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('array vazio quando não há atrasados', async () => {
    const res = await request(app).get('/emprestimos/atrasados');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});
