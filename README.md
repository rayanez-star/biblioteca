# Trabalho Avaliativo 3 — Biblioteca

Projeto Full Stack acadêmico para gerenciamento simples de uma biblioteca. A estrutura segue o padrão do projeto-base Codeschool: pasta `api` separada da pasta `site`, com `config`, `models`, `controllers` e `routes` no Back-end.

## 1. Regra de negócio

O sistema permite gerenciar três entidades:

1. **Autores:** nome e nacionalidade.
2. **Livros:** título, ano, ISBN opcional e autor relacionado.
3. **Empréstimos:** nome do leitor, livro relacionado, datas e situação.

### Relacionamentos

- Um autor pode possuir vários livros (1:N).
- Um livro pertence a um autor (N:1).
- Um livro pode possuir vários empréstimos (1:N).
- Cada empréstimo pertence a um livro (N:1).

As chaves estrangeiras impedem a exclusão de um autor que ainda possua livros e de um livro que possua empréstimos. Primeiro é necessário excluir ou reorganizar os registros dependentes.

## 2. Estrutura de pastas

```text
trabalho_avaliativo_3_biblioteca/
├── api/
│   ├── index.js
│   ├── package.json
│   ├── database.sql
│   ├── .env.example
│   └── src/
│       ├── config/
│       │   ├── database.js
│       │   └── seed.js
│       ├── models/
│       │   ├── Autor.js
│       │   ├── Livro.js
│       │   └── Emprestimo.js
│       ├── controllers/
│       │   ├── AutorController.js
│       │   ├── LivroController.js
│       │   └── EmprestimoController.js
│       └── routes/
│           ├── autorRoutes.js
│           ├── livroRoutes.js
│           └── emprestimoRoutes.js
└── site/
    ├── index.html
    ├── css/style.css
    └── js/script.js
```

## 3. Tecnologias utilizadas

- **Node.js:** ambiente de execução do JavaScript no Back-end.
- **Express:** criação do servidor e das rotas da API.
- **Sequelize:** ORM usado para mapear Models e tabelas, criar relacionamentos e executar operações no banco.
- **SQLite:** banco de dados relacional que fica em um arquivo local e não exige servidor, usuário ou senha.
- **sqlite3:** driver que permite ao Sequelize acessar o arquivo SQLite.
- **dotenv:** leitura da variável PORT no arquivo `.env` (opcional).
- **cors:** permite que o site, servido em outra origem/porta, faça requisições à API.
- **HTML, CSS e JavaScript:** construção da interface.
- **Fetch API:** consumo assíncrono dos endpoints no Front-end.

## 4. Como executar no Ubuntu (sem MariaDB e sem senha)

**Importante:** esta versão utiliza SQLite. Não execute `mariadb -u root -p < database.sql` e não precisa abrir o MariaDB. O Sequelize cria as três tabelas automaticamente no primeiro início da API. O arquivo `api/biblioteca.sqlite` será criado localmente.

1. Extraia o ZIP e abra a pasta `trabalho_avaliativo_3_biblioteca` no VS Code.
2. Abra o terminal integrado e entre na pasta da API:

```bash
cd api
```

3. Instale as dependências:

```bash
npm install
```

4. (Opcional) Crie o arquivo de ambiente para definir a porta:

```bash
cp .env.example .env
```

5. Inicie a API:

```bash
npm start
```

A mensagem esperada é:

```text
Banco SQLite conectado com sucesso.
Dados iniciais da biblioteca cadastrados.
API rodando em http://localhost:3000
```

A carga de dados de exemplo ocorre somente quando ainda não há autores cadastrados. Não feche esse terminal enquanto estiver usando o sistema.

6. No VS Code, abra `site/index.html`, clique com o botão direito e escolha **Open with Live Server**. A API deve continuar rodando no primeiro terminal.

## 5. Banco de dados e modelagem

O banco é relacional e possui três tabelas, com chaves primárias e estrangeiras:

- `autores`: chave primária `id`.
- `livros`: chave primária `id` e chave estrangeira `autorId` que referencia `autores.id`.
- `emprestimos`: chave primária `id` e chave estrangeira `livroId` que referencia `livros.id`.

O Sequelize cria as tabelas e as restrições a partir dos Models e dos relacionamentos configurados em `api/index.js`, por meio de `sequelize.sync()`. O arquivo `database.sql` documenta o esquema equivalente em SQL; não é necessário importá-lo para executar a aplicação.

## 6. Endpoints da API

Todas as rotas abaixo usam o prefixo `http://localhost:3000/api`.

| Entidade | Método | Endpoint | Função |
|---|---|---|---|
| Autores | GET | `/autores` | Lista autores |
| Autores | GET | `/autores/:id` | Busca um autor |
| Autores | POST | `/autores` | Cadastra autor |
| Autores | PUT | `/autores/:id` | Atualiza autor |
| Autores | DELETE | `/autores/:id` | Exclui autor |
| Livros | GET | `/livros` | Lista livros com autores |
| Livros | GET | `/livros/:id` | Busca um livro |
| Livros | POST | `/livros` | Cadastra livro |
| Livros | PUT | `/livros/:id` | Atualiza livro |
| Livros | DELETE | `/livros/:id` | Exclui livro |
| Empréstimos | GET | `/emprestimos` | Lista empréstimos com livros/autores |
| Empréstimos | GET | `/emprestimos/:id` | Busca um empréstimo |
| Empréstimos | POST | `/emprestimos` | Registra empréstimo |
| Empréstimos | PUT | `/emprestimos/:id` | Atualiza empréstimo |
| Empréstimos | DELETE | `/emprestimos/:id` | Exclui empréstimo |

## 7. Exemplos de JSON

### POST /api/autores

```json
{
    "nome": "Carolina Maria de Jesus",
    "nacionalidade": "Brasileira"
}
```

### POST /api/livros

```json
{
    "titulo": "Quarto de Despejo",
    "ano": 1960,
    "isbn": "978-85-01-00005-9",
    "autorId": 1
}
```

### POST /api/emprestimos

```json
{
    "nomeLeitor": "João da Silva",
    "livroId": 1,
    "dataEmprestimo": "2026-12-07",
    "dataDevolucao": null,
    "status": "Em andamento"
}
```

## 8. Códigos de status HTTP

- `200`: consulta, atualização ou exclusão concluída.
- `201`: novo registro criado.
- `400`: dados inválidos ou operação impedida por relacionamento.
- `404`: autor, livro, empréstimo ou rota não encontrado.
- `500`: erro inesperado no processamento do servidor.

## 9. Como as três seções são construídas dinamicamente

O arquivo `site/js/script.js` executa três requisições GET usando `fetch()`:

- `GET /api/autores` alimenta a tabela de autores e o select de autores no formulário de livros.
- `GET /api/livros` alimenta a tabela de livros e o select de livros no formulário de empréstimos.
- `GET /api/emprestimos` alimenta a tabela de empréstimos.

Os dados são renderizados no HTML por funções `renderizarAutores()`, `renderizarLivros()` e `renderizarEmprestimos()`.

## 10. Observações para a apresentação

- **Sequelize:** ORM que mapeia objetos JavaScript para tabelas relacionais.
- **SQLite:** banco relacional armazenado em arquivo local; não precisa de servidor nem de senha.
- **Routes:** definem os endpoints e direcionam as requisições.
- **Controllers:** recebem requisições, validam dados e montam as respostas.
- **Models:** representam as entidades e realizam as operações no banco pelo Sequelize.
- **Fetch:** permite que o Front-end faça requisições HTTP assíncronas para a API.
