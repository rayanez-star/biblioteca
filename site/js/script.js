/**
 * ============================================================================
 * FRONT-END - BIBLIOTECA
 * Consome a API REST usando a função fetch() do JavaScript.
 * ============================================================================
 */

const API_URL = 'http://localhost:3000/api';

let autores = [];
let livros = [];
let emprestimos = [];

// ---------------------------------------------------------------------------
// FUNÇÕES AUXILIARES
// ---------------------------------------------------------------------------

async function apiFetch(caminho, opcoes = {}) {
    const resposta = await fetch(`${API_URL}${caminho}`, {
        headers: {
            'Content-Type': 'application/json',
        },
        ...opcoes,
    });

    const dados = await resposta.json().catch(() => ({}));

    if (!resposta.ok) {
        throw new Error(dados.mensagem || 'Não foi possível realizar a operação.');
    }

    return dados;
}

function escaparHTML(valor) {
    return String(valor ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function formatarData(data) {
    if (!data) {
        return '-';
    }

    const partes = String(data).slice(0, 10).split('-');

    if (partes.length !== 3) {
        return data;
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function mostrarMensagem(texto, tipo = 'sucesso') {
    const elemento = document.getElementById('mensagem');

    elemento.textContent = texto;
    elemento.className = `mensagem visivel ${tipo}`;
}

function ocultarMensagem() {
    const elemento = document.getElementById('mensagem');
    elemento.textContent = '';
    elemento.className = 'mensagem';
}

// ---------------------------------------------------------------------------
// CARREGAMENTO DOS DADOS DA API
// ---------------------------------------------------------------------------

async function carregarDados() {
    try {
        const resultados = await Promise.all([
            apiFetch('/autores'),
            apiFetch('/livros'),
            apiFetch('/emprestimos'),
        ]);

        autores = resultados[0];
        livros = resultados[1];
        emprestimos = resultados[2];

        atualizarResumo();
        renderizarAutores();
        renderizarLivros();
        renderizarEmprestimos();
        preencherSelectAutores();
        preencherSelectLivros();
    } catch (erro) {
        mostrarMensagem(`Erro ao carregar os dados: ${erro.message}`, 'erro');
    }
}

function atualizarResumo() {
    document.getElementById('totalAutores').textContent = autores.length;
    document.getElementById('totalLivros').textContent = livros.length;
    document.getElementById('totalEmprestimos').textContent = emprestimos.length;
}

// ---------------------------------------------------------------------------
// SEÇÃO 1 - AUTORES
// ---------------------------------------------------------------------------

function renderizarAutores() {
    const lista = document.getElementById('listaAutores');
    document.getElementById('quantidadeAutores').textContent = `${autores.length} registros`;

    if (autores.length === 0) {
        lista.innerHTML = '<tr><td colspan="4" class="vazio">Nenhum autor cadastrado.</td></tr>';
        return;
    }

    lista.innerHTML = autores.map((autor) => `
        <tr>
            <td>${autor.id}</td>
            <td>${escaparHTML(autor.nome)}</td>
            <td>${escaparHTML(autor.nacionalidade || '-')}</td>
            <td>
                <div class="acoes-tabela">
                    <button class="botao botao-editar botao-pequeno" data-acao="editar-autor" data-id="${autor.id}">Editar</button>
                    <button class="botao botao-excluir botao-pequeno" data-acao="excluir-autor" data-id="${autor.id}">Excluir</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function preencherSelectAutores() {
    const select = document.getElementById('livroAutor');
    const valorAtual = select.value;

    select.innerHTML = '<option value="">Selecione um autor</option>';

    autores.forEach((autor) => {
        select.innerHTML += `
            <option value="${autor.id}">${escaparHTML(autor.nome)}</option>
        `;
    });

    if (autores.some((autor) => String(autor.id) === valorAtual)) {
        select.value = valorAtual;
    }
}

function limparFormularioAutor() {
    document.getElementById('formAutor').reset();
    document.getElementById('autorId').value = '';
    document.getElementById('tituloFormAutor').textContent = 'Adicionar autor';
    document.getElementById('botaoSalvarAutor').textContent = 'Salvar autor';
    document.getElementById('cancelarAutor').classList.add('oculto');
}

document.getElementById('formAutor').addEventListener('submit', async (evento) => {
    evento.preventDefault();
    ocultarMensagem();

    const id = document.getElementById('autorId').value;
    const dados = {
        nome: document.getElementById('autorNome').value,
        nacionalidade: document.getElementById('autorNacionalidade').value,
    };

    try {
        await apiFetch(id ? `/autores/${id}` : '/autores', {
            method: id ? 'PUT' : 'POST',
            body: JSON.stringify(dados),
        });

        limparFormularioAutor();
        await carregarDados();
        mostrarMensagem(id ? 'Autor atualizado com sucesso!' : 'Autor cadastrado com sucesso!');
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
});

document.getElementById('cancelarAutor').addEventListener('click', limparFormularioAutor);

function editarAutor(id) {
    const autor = autores.find((item) => item.id === Number(id));

    if (!autor) {
        return;
    }

    document.getElementById('autorId').value = autor.id;
    document.getElementById('autorNome').value = autor.nome;
    document.getElementById('autorNacionalidade').value = autor.nacionalidade || '';
    document.getElementById('tituloFormAutor').textContent = 'Editar autor';
    document.getElementById('botaoSalvarAutor').textContent = 'Atualizar autor';
    document.getElementById('cancelarAutor').classList.remove('oculto');
    document.getElementById('autores').scrollIntoView({ behavior: 'smooth' });
}

async function excluirAutor(id) {
    if (!confirm('Deseja realmente excluir este autor?')) {
        return;
    }

    try {
        await apiFetch(`/autores/${id}`, { method: 'DELETE' });
        await carregarDados();
        mostrarMensagem('Autor excluído com sucesso!');
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// ---------------------------------------------------------------------------
// SEÇÃO 2 - LIVROS
// ---------------------------------------------------------------------------

function renderizarLivros() {
    const lista = document.getElementById('listaLivros');
    document.getElementById('quantidadeLivros').textContent = `${livros.length} registros`;

    if (livros.length === 0) {
        lista.innerHTML = '<tr><td colspan="5" class="vazio">Nenhum livro cadastrado.</td></tr>';
        return;
    }

    lista.innerHTML = livros.map((livro) => `
        <tr>
            <td>${livro.id}</td>
            <td>${escaparHTML(livro.titulo)}</td>
            <td>${escaparHTML(livro.autor ? livro.autor.nome : 'Autor não informado')}</td>
            <td>${livro.ano}</td>
            <td>
                <div class="acoes-tabela">
                    <button class="botao botao-editar botao-pequeno" data-acao="editar-livro" data-id="${livro.id}">Editar</button>
                    <button class="botao botao-excluir botao-pequeno" data-acao="excluir-livro" data-id="${livro.id}">Excluir</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function limparFormularioLivro() {
    document.getElementById('formLivro').reset();
    document.getElementById('livroId').value = '';
    document.getElementById('tituloFormLivro').textContent = 'Adicionar livro';
    document.getElementById('botaoSalvarLivro').textContent = 'Salvar livro';
    document.getElementById('cancelarLivro').classList.add('oculto');
}

document.getElementById('formLivro').addEventListener('submit', async (evento) => {
    evento.preventDefault();
    ocultarMensagem();

    const id = document.getElementById('livroId').value;
    const dados = {
        titulo: document.getElementById('livroTitulo').value,
        autorId: document.getElementById('livroAutor').value,
        ano: document.getElementById('livroAno').value,
        isbn: document.getElementById('livroIsbn').value,
    };

    try {
        await apiFetch(id ? `/livros/${id}` : '/livros', {
            method: id ? 'PUT' : 'POST',
            body: JSON.stringify(dados),
        });

        limparFormularioLivro();
        await carregarDados();
        mostrarMensagem(id ? 'Livro atualizado com sucesso!' : 'Livro cadastrado com sucesso!');
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
});

document.getElementById('cancelarLivro').addEventListener('click', limparFormularioLivro);

function editarLivro(id) {
    const livro = livros.find((item) => item.id === Number(id));

    if (!livro) {
        return;
    }

    document.getElementById('livroId').value = livro.id;
    document.getElementById('livroTitulo').value = livro.titulo;
    document.getElementById('livroAutor').value = livro.autorId;
    document.getElementById('livroAno').value = livro.ano;
    document.getElementById('livroIsbn').value = livro.isbn || '';
    document.getElementById('tituloFormLivro').textContent = 'Editar livro';
    document.getElementById('botaoSalvarLivro').textContent = 'Atualizar livro';
    document.getElementById('cancelarLivro').classList.remove('oculto');
    document.getElementById('livros').scrollIntoView({ behavior: 'smooth' });
}

async function excluirLivro(id) {
    if (!confirm('Deseja realmente excluir este livro?')) {
        return;
    }

    try {
        await apiFetch(`/livros/${id}`, { method: 'DELETE' });
        await carregarDados();
        mostrarMensagem('Livro excluído com sucesso!');
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// ---------------------------------------------------------------------------
// SEÇÃO 3 - EMPRÉSTIMOS
// ---------------------------------------------------------------------------

function preencherSelectLivros() {
    const select = document.getElementById('emprestimoLivro');
    const valorAtual = select.value;

    select.innerHTML = '<option value="">Selecione um livro</option>';

    livros.forEach((livro) => {
        select.innerHTML += `
            <option value="${livro.id}">${escaparHTML(livro.titulo)}</option>
        `;
    });

    if (livros.some((livro) => String(livro.id) === valorAtual)) {
        select.value = valorAtual;
    }
}

function renderizarEmprestimos() {
    const lista = document.getElementById('listaEmprestimos');
    document.getElementById('quantidadeEmprestimos').textContent = `${emprestimos.length} registros`;

    if (emprestimos.length === 0) {
        lista.innerHTML = '<tr><td colspan="7" class="vazio">Nenhum empréstimo cadastrado.</td></tr>';
        return;
    }

    lista.innerHTML = emprestimos.map((emprestimo) => {
        const nomeLivro = emprestimo.livro ? emprestimo.livro.titulo : 'Livro não informado';
        const classeStatus = emprestimo.status === 'Devolvido' ? 'status status-devolvido' : 'status';

        return `
            <tr>
                <td>${emprestimo.id}</td>
                <td>${escaparHTML(emprestimo.nomeLeitor)}</td>
                <td>${escaparHTML(nomeLivro)}</td>
                <td>${formatarData(emprestimo.dataEmprestimo)}</td>
                <td>${formatarData(emprestimo.dataDevolucao)}</td>
                <td><span class="${classeStatus}">${escaparHTML(emprestimo.status)}</span></td>
                <td>
                    <div class="acoes-tabela">
                        <button class="botao botao-editar botao-pequeno" data-acao="editar-emprestimo" data-id="${emprestimo.id}">Editar</button>
                        <button class="botao botao-excluir botao-pequeno" data-acao="excluir-emprestimo" data-id="${emprestimo.id}">Excluir</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function limparFormularioEmprestimo() {
    document.getElementById('formEmprestimo').reset();
    document.getElementById('emprestimoId').value = '';
    document.getElementById('tituloFormEmprestimo').textContent = 'Registrar empréstimo';
    document.getElementById('botaoSalvarEmprestimo').textContent = 'Salvar empréstimo';
    document.getElementById('cancelarEmprestimo').classList.add('oculto');
}

document.getElementById('formEmprestimo').addEventListener('submit', async (evento) => {
    evento.preventDefault();
    ocultarMensagem();

    const id = document.getElementById('emprestimoId').value;
    const dados = {
        nomeLeitor: document.getElementById('emprestimoLeitor').value,
        livroId: document.getElementById('emprestimoLivro').value,
        dataEmprestimo: document.getElementById('emprestimoData').value,
        dataDevolucao: document.getElementById('emprestimoDevolucao').value || null,
        status: document.getElementById('emprestimoStatus').value,
    };

    try {
        await apiFetch(id ? `/emprestimos/${id}` : '/emprestimos', {
            method: id ? 'PUT' : 'POST',
            body: JSON.stringify(dados),
        });

        limparFormularioEmprestimo();
        await carregarDados();
        mostrarMensagem(id ? 'Empréstimo atualizado com sucesso!' : 'Empréstimo registrado com sucesso!');
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
});

document.getElementById('cancelarEmprestimo').addEventListener('click', limparFormularioEmprestimo);

function editarEmprestimo(id) {
    const emprestimo = emprestimos.find((item) => item.id === Number(id));

    if (!emprestimo) {
        return;
    }

    document.getElementById('emprestimoId').value = emprestimo.id;
    document.getElementById('emprestimoLeitor').value = emprestimo.nomeLeitor;
    document.getElementById('emprestimoLivro').value = emprestimo.livroId;
    document.getElementById('emprestimoData').value = String(emprestimo.dataEmprestimo).slice(0, 10);
    document.getElementById('emprestimoDevolucao').value = emprestimo.dataDevolucao
        ? String(emprestimo.dataDevolucao).slice(0, 10)
        : '';
    document.getElementById('emprestimoStatus').value = emprestimo.status;
    document.getElementById('tituloFormEmprestimo').textContent = 'Editar empréstimo';
    document.getElementById('botaoSalvarEmprestimo').textContent = 'Atualizar empréstimo';
    document.getElementById('cancelarEmprestimo').classList.remove('oculto');
    document.getElementById('emprestimos').scrollIntoView({ behavior: 'smooth' });
}

async function excluirEmprestimo(id) {
    if (!confirm('Deseja realmente excluir este empréstimo?')) {
        return;
    }

    try {
        await apiFetch(`/emprestimos/${id}`, { method: 'DELETE' });
        await carregarDados();
        mostrarMensagem('Empréstimo excluído com sucesso!');
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// ---------------------------------------------------------------------------
// AÇÕES DOS BOTÕES DAS TRÊS TABELAS
// ---------------------------------------------------------------------------

document.addEventListener('click', (evento) => {
    const botao = evento.target.closest('button[data-acao]');

    if (!botao) {
        return;
    }

    const { acao, id } = botao.dataset;

    switch (acao) {
        case 'editar-autor':
            editarAutor(id);
            break;
        case 'excluir-autor':
            excluirAutor(id);
            break;
        case 'editar-livro':
            editarLivro(id);
            break;
        case 'excluir-livro':
            excluirLivro(id);
            break;
        case 'editar-emprestimo':
            editarEmprestimo(id);
            break;
        case 'excluir-emprestimo':
            excluirEmprestimo(id);
            break;
        default:
            break;
    }
});

// Ao abrir a página, busca os dados das três entidades na API.
document.addEventListener('DOMContentLoaded', carregarDados);
