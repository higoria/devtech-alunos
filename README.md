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

## Versionar e compartilhar no GitHub

O arquivo ZIP entregue já inclui o histórico Git com o projeto versionado. Depois de extrair o ZIP e criar um repositório vazio no GitHub (sem README gerado pelo site), execute na pasta do projeto:

```bash
git remote add origin https://github.com/SEU-USUARIO/devtech-alunos.git
git push -u origin main
```

Troque `SEU-USUARIO` pelo seu usuário. Se o aplicativo usado para extrair o ZIP não preservar a pasta oculta `.git`, inicialize novamente com `git init -b main`, `git add .` e `git commit -m "Implementa gerenciamento de alunos e relatorios"` antes de adicionar o remote.
