export class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = idade;
    this.curso = curso;
    this.notaFinal = notaFinal;
  }

  isAprovado() {
    return this.notaFinal >= 7;
  }

  toString() {
    const nota = this.notaFinal.toLocaleString('pt-BR', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });
    return `${this.nome}, ${this.idade} anos, ${this.curso}, nota ${nota} (${this.isAprovado() ? 'aprovado' : 'reprovado'})`;
  }
}
