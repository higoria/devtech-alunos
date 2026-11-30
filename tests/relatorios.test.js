import test from 'node:test';
import assert from 'node:assert/strict';
import { Aluno } from '../src/aluno.js';
import { gerarRelatorios } from '../src/relatorios.js';

test('classe e relatórios com alunos de três cursos e notas distintas', () => {
  const alunos = [
    new Aluno('Zoe', 20, 'JavaScript', 8),
    new Aluno('Ana', 24, 'Python', 6),
    new Aluno('Bruno', 22, 'JavaScript', 7),
  ];
  assert.equal(alunos[0].isAprovado(), true);
  assert.equal(alunos[1].isAprovado(), false);
  assert.match(alunos[0].toString(), /Zoe, 20 anos, JavaScript, nota 8,0 \(aprovado\)/);

  const resultado = gerarRelatorios(alunos);
  assert.deepEqual(resultado.aprovados, [alunos[0], alunos[2]]);
  assert.equal(resultado.mediaNotas, 7);
  assert.equal(resultado.mediaIdades, 22);
  assert.deepEqual(resultado.nomesOrdenados, ['Ana', 'Bruno', 'Zoe']);
  assert.deepEqual(resultado.quantidadesPorCurso, { JavaScript: 2, Python: 1, Java: 0 });
});

test('sem alunos, médias não dividem por zero e cursos começam zerados', () => {
  const resultado = gerarRelatorios([]);
  assert.equal(resultado.mediaNotas, null);
  assert.equal(resultado.mediaIdades, null);
  assert.deepEqual(resultado.aprovados, []);
  assert.deepEqual(resultado.nomesOrdenados, []);
  assert.deepEqual(resultado.quantidadesPorCurso, { JavaScript: 0, Python: 0, Java: 0 });
});
