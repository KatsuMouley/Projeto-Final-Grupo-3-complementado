# 📚 Biblioteca API

Projeto Final — Integração de Sistemas de Software  
Grupo 03 · Node.js sem SQL

---

## Tecnologias

- Node.js + Express
- Axios (integração Open Library)
- Jest + Supertest (testes)

---

## Instalação

```bash
npm install
```

---

## Execução

```bash
# Desenvolvimento (reinicia ao salvar)
npm run dev

# Produção
npm start
```

Servidor disponível em `http://localhost:3000`

---

## Testes

```bash
npx jest
```

---

## Endpoints

### Livros

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/livros` | Lista todos os livros |
| POST | `/livros` | Cadastra livro pelo ISBN (busca na Open Library) |
| GET | `/livros/:isbn` | Busca livro por ISBN |

**POST /livros — body:**
```json
{ "isbn": "9780261103573" }
```

**Resposta 201:**
```json
{
  "id": 1,
  "isbn": "9780261103573",
  "titulo": "The Lord of the Rings",
  "autor": "J.R.R. Tolkien",
  "capa": "https://covers.openlibrary.org/...",
  "disponivel": true
}
```

---

### Empréstimos

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/emprestimos` | Realiza empréstimo |
| PUT | `/emprestimos/:id/devolver` | Devolve livro e calcula multa |
| GET | `/emprestimos/atrasados` | Lista empréstimos não devolvidos |

**POST /emprestimos — body:**
```json
{ "livroId": 1, "usuario": "Maria" }
```

**PUT /emprestimos/1/devolver — resposta:**
```json
{
  "status": "aceito",
  "mensagem": "Multa de R$10.00 registrada",
  "diasAtraso": 5,
  "multa": 10
}
```

---

### Eventos

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/eventos/devolucao-atrasada` | Registra evento de devolução atrasada |

**POST /eventos/devolucao-atrasada — body:**
```json
{
  "emprestimoId": 1,
  "usuario": "Maria",
  "diasAtraso": 5,
  "multa": 10.00
}
```

**Resposta 202:**
```json
{
  "status": "aceito",
  "mensagem": "Multa de R$10.00 registrada"
}
```

---

## Regras de negócio

**Multa progressiva:**

| Período | Valor |
|---------|-------|
| 1–3 dias | R$ 1,00/dia |
| 4–7 dias | R$ 2,00/dia |
| +7 dias | R$ 3,00/dia |
| Máximo | R$ 30,00 |

- Livro indisponível → `400 Bad Request`
- Devolução sem empréstimo ativo → `404 Not Found`
- ISBN não encontrado na Open Library → cadastro com dados manuais

---

## Estrutura do projeto

```
├── app.js
├── routes/
│   ├── livrosRoutes.js
│   ├── emprestimosRoutes.js
│   └── eventosRoutes.js
├── controllers/
│   ├── livrosController.js
│   ├── emprestimosController.js
│   └── eventosController.js
├── services/
│   ├── livrosService.js
│   ├── emprestimosService.js
│   └── eventosService.js
├── data/
│   └── banco.js
└── tests/
    └── biblioteca.test.js
```
