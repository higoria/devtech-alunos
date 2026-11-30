export const cursos = ['JavaScript', 'Python', 'Java'];

export const gerarRelatorios = (alunos) => {
  const aprovados = alunos.filter((aluno) => aluno.isAprovado());
  const mediaNotas = alunos.length
    ? alunos.reduce((soma, aluno) => soma + aluno.notaFinal, 0) / alunos.length
    : null;
  const mediaIdades = alunos.length
    ? alunos.reduce((soma, aluno) => soma + aluno.idade, 0) / alunos.length
    : null;
  const nomesOrdenados = alunos
    .map((aluno) => aluno.nome)
    .sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const quantidadesPorCurso = Object.fromEntries(cursos.map((curso) => [curso, 0]));
  alunos.forEach((aluno) => {
    quantidadesPorCurso[aluno.curso] += 1;
  });

  return { aprovados, mediaNotas, mediaIdades, nomesOrdenados, quantidadesPorCurso };
};
