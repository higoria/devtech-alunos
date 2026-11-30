# DevTech Academy - Gerenciamento de Alunos

Atividade EC01: exercícios 1 a 4 resolvidos em uma única página, com HTML sem CSS e JavaScript puro.

## O que o sistema faz

- Cadastra, lista, edita e exclui alunos em um array em memória.
- Usa a classe `Aluno`, com construtor, `isAprovado()` (nota >= 7) e `toString()`.
- Usa `addEventListener` e funções anônimas nos cliques, além de arrow functions na manipulação dos dados.
- Atualiza automaticamente os relatórios de aprovados, médias, nomes ordenados e contagem por curso após cada operação.
- Usa `filter`, `map`, `reduce`, `sort` e `forEach` nos relatórios.

**Importante:** os dados ficam apenas na memória da página e desaparecem quando ela é recarregada, conforme o enunciado.

## Executar no Docker (desenvolvimento)

Na pasta do projeto:

```bash
docker compose up --build
```

Abra <http://localhost:8000>. A pasta é montada no contêiner: ao alterar os arquivos, basta atualizar a página. Para encerrar, use `Ctrl+C` e `docker compose down`.

Como alternativa, sem Docker: `python3 -m http.server 8000` na pasta do projeto, depois abra a mesma URL. É necessário um servidor HTTP por causa dos módulos JavaScript.

## Testes

Com Node.js instalado, execute `npm test`. Os testes verificam a classe, as médias, a aprovação, a ordenação, as contagens e a lista vazia. O app não precisa de pacotes npm para rodar.

## Código no GitHub

Este projeto já está publicado em <https://github.com/higoria/devtech-alunos>. Para entregar a atividade, compartilhe esse link. Para obter a versão atual e continuar o desenvolvimento:

```bash
git clone https://github.com/higoria/devtech-alunos.git
cd devtech-alunos
```

O ZIP entregue anteriormente é uma cópia offline com histórico Git independente. Para fazer novas alterações no repositório publicado, comece pelo `git clone` acima.
