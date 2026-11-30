import { Aluno } from './aluno.js';
import { cursos, gerarRelatorios } from './relatorios.js';

// Dados mantidos em memória: ao recarregar a página, a lista recomeça vazia.
const alunos = [];
let alunoEmEdicao = null;

const formulario = document.querySelector('#formulario-aluno');
const nome = document.querySelector('#nome');
const idade = document.querySelector('#idade');
const curso = document.querySelector('#curso');
const notaFinal = document.querySelector('#nota-final');
const corpoTabela = document.querySelector('#corpo-tabela');
const mensagem = document.querySelector('#mensagem');
const botaoSalvar = document.querySelector('#botao-salvar');
const botaoCancelar = document.querySelector('#botao-cancelar');

const formatarNumero = (valor) =>
  valor.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 2 });

const criarItem = (texto) => {
  const item = document.createElement('li');
  item.textContent = texto;
  return item;
};

const preencherLista = (elemento, valores, vazio) => {
  elemento.replaceChildren();
  if (!valores.length) {
    elemento.append(criarItem(vazio));
    return;
  }
  valores.forEach((valor) => elemento.append(criarItem(valor)));
};

const renderizarRelatorios = () => {
  const { aprovados, mediaNotas, mediaIdades, nomesOrdenados, quantidadesPorCurso } =
    gerarRelatorios(alunos);

  preencherLista(
    document.querySelector('#aprovados'),
    aprovados.map((aluno) => aluno.toString()),
    'Nenhum aluno aprovado.',
  );
  document.querySelector('#media-notas').textContent =
    mediaNotas === null ? 'Nenhum aluno cadastrado.' : formatarNumero(mediaNotas);
  document.querySelector('#media-idades').textContent =
    mediaIdades === null ? 'Nenhum aluno cadastrado.' : `${formatarNumero(mediaIdades)} anos`;
  preencherLista(document.querySelector('#nomes-ordenados'), nomesOrdenados, 'Nenhum aluno cadastrado.');
  preencherLista(
    document.querySelector('#quantidades-cursos'),
    cursos.map((item) => `${item}: ${quantidadesPorCurso[item]}`),
    'Nenhum curso.',
  );
};

const encerrarEdicao = () => {
  alunoEmEdicao = null;
  formulario.reset();
  botaoSalvar.textContent = 'Cadastrar';
  botaoCancelar.hidden = true;
};

const renderizarTabela = () => {
  corpoTabela.replaceChildren();

  alunos.forEach((aluno) => {
    const linha = document.createElement('tr');
    [aluno.nome, aluno.idade, aluno.curso, formatarNumero(aluno.notaFinal),
      aluno.isAprovado() ? 'Aprovado' : 'Reprovado'].forEach((valor) => {
      const celula = document.createElement('td');
      celula.textContent = valor;
      linha.append(celula);
    });

    const acoes = document.createElement('td');
    const editar = document.createElement('button');
    editar.type = 'button';
    editar.textContent = 'Editar';
    editar.addEventListener('click', function () {
      alunoEmEdicao = aluno;
      nome.value = aluno.nome;
      idade.value = aluno.idade;
      curso.value = aluno.curso;
      notaFinal.value = aluno.notaFinal;
      botaoSalvar.textContent = 'Salvar edição';
      botaoCancelar.hidden = false;
      mensagem.textContent = `Editando ${aluno.nome}.`;
      nome.focus();
    });

    const excluir = document.createElement('button');
    excluir.type = 'button';
    excluir.textContent = 'Excluir';
    excluir.addEventListener('click', function () {
      const indice = alunos.findIndex((item) => item === aluno);
      if (indice === -1) return;
      alunos.splice(indice, 1);
      if (alunoEmEdicao === aluno) encerrarEdicao();
      renderizar();
      mensagem.textContent = `Aluno ${aluno.nome} excluído.`;
      console.log(mensagem.textContent);
    });

    acoes.append(editar, ' ', excluir);
    linha.append(acoes);
    corpoTabela.append(linha);
  });
};

const renderizar = () => {
  renderizarTabela();
  renderizarRelatorios();
};

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  if (!formulario.reportValidity()) return;

  const dados = {
    nome: nome.value.trim(),
    idade: Number(idade.value),
    curso: curso.value,
    notaFinal: Number(notaFinal.value),
  };

  if (!dados.nome || !Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120 ||
      !cursos.includes(dados.curso) || !Number.isFinite(dados.notaFinal) ||
      dados.notaFinal < 0 || dados.notaFinal > 10) {
    mensagem.textContent = 'Confira nome, idade, curso e nota final.';
    return;
  }

  const eraEdicao = alunoEmEdicao !== null;
  if (eraEdicao) {
    Object.assign(alunoEmEdicao, dados);
  } else {
    alunos.push(new Aluno(dados.nome, dados.idade, dados.curso, dados.notaFinal));
  }

  const descricao = eraEdicao ? alunoEmEdicao.toString() : alunos.at(-1).toString();
  encerrarEdicao();
  renderizar();
  mensagem.textContent = eraEdicao ? `Aluno editado: ${descricao}` : `Aluno cadastrado: ${descricao}`;
  console.log(mensagem.textContent);
});

botaoCancelar.addEventListener('click', function () {
  encerrarEdicao();
  mensagem.textContent = 'Edição cancelada.';
});

renderizar();
