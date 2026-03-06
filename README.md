
# Testes Automatizados – QS Acadêmico

Projeto desenvolvido para a atividade da disciplina de **Qualidade de Software**, com o objetivo de implementar **testes automatizados End‑to‑End utilizando Playwright** no sistema **QS Acadêmico**.

## Objetivo

Validar automaticamente as principais funcionalidades do sistema acadêmico disponibilizado no GitHub Pages, garantindo que os comportamentos esperados estejam funcionando corretamente.

O sistema permite:

- Cadastro de alunos
- Inserção de três notas
- Cálculo automático da média
- Classificação do aluno
- Busca de alunos
- Exclusão de registros
- Visualização de estatísticas

## Tecnologias Utilizadas

- JavaScript
- Node.js
- Playwright
- GitHub Pages

## Estrutura do Projeto

```
02-TesteAutomatizado-playwright
│
├── tests
│   ├── cadastro.spec.js
│   ├── busca.spec.js
│   ├── exclusao.spec.js
│   └── validacao.spec.js
│
├── playwright.config.js
├── package.json
├── README.md
└── .gitignore
```

## Tipos de Testes Implementados

### Cadastro de Aluno
Verifica se um aluno pode ser cadastrado corretamente no sistema com três notas válidas.

### Busca de Aluno
Valida se a funcionalidade de busca localiza alunos cadastrados.

### Exclusão de Aluno
Testa se o sistema permite remover registros da tabela.

### Validação de Dados
Garante que o sistema não permita cadastrar alunos com notas inválidas.

## Como Executar os Testes

1. Instale as dependências:

```
npm install
```

2. Instale os navegadores do Playwright:

```
npx playwright install
```

3. Execute os testes:

```
npm test
```

## Relatório de Testes

Após executar os testes, o Playwright gera automaticamente um relatório HTML.

Para visualizar:

```
npm run report
```

## URL Testada

Os testes foram configurados para executar no GitHub Pages:

```
https://vitorvcbdev.github.io/02-TesteAutomatizado/
```

## Autor

Vitor Vilela Cintra Bitencourt
