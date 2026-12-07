-- Esquema relacional do Sistema de Biblioteca (SQLite)
-- No projeto, o Sequelize cria estas tabelas automaticamente com sequelize.sync().
-- Este arquivo documenta a estrutura do banco; não precisa ser importado pelo terminal.

CREATE TABLE IF NOT EXISTS autores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome VARCHAR(100) NOT NULL,
    nacionalidade VARCHAR(60)
);

CREATE TABLE IF NOT EXISTS livros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo VARCHAR(150) NOT NULL,
    ano INTEGER NOT NULL,
    isbn VARCHAR(30),
    autorId INTEGER NOT NULL,
    FOREIGN KEY (autorId) REFERENCES autores(id) ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS emprestimos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nomeLeitor VARCHAR(100) NOT NULL,
    dataEmprestimo DATE NOT NULL,
    dataDevolucao DATE,
    status VARCHAR(30) NOT NULL DEFAULT 'Em andamento',
    livroId INTEGER NOT NULL,
    FOREIGN KEY (livroId) REFERENCES livros(id) ON DELETE RESTRICT ON UPDATE CASCADE
);
