# GitSearch

Esse projeto foi gerado usando [Angular CLI](https://github.com/angular/angular-cli) version 22.0.5, com o intuito de pesquisar usuários no GitHub e obter informações básicas do usuários e de seus repositórios.

A aplicação permite:
- Pesquisar usuários do GitHub
- Visualizar informações do perfil
- Listar os repositórios do usuário
- Filtrar repositórios por nome
- Ordenar repositórios por nome ou quantidade de estrelas
- Visualizar detalhes de um repositório
- Paginar a lista de repositórios
- Exibir mensagens de erro utilizando SweetAlert2

## Instalação

Para rodar localmente, clone o repositório e entre na pasta do projeto:

```bash
cd git-search
```

Instale as dependências:

```bash
npm install
```

## Executando a aplicação

```bash
ng serve
```

Caso o Angular CLI não esteja instalado globalmente, utilize:

```bash
npx ng serve
```

Abra o browser e navegue para `http://localhost:4200/`.

## Testes unitários

Para executar testes com o [Vitest](https://vitest.dev/) test runner, use o comando:

```bash
ng test
```

## Teste E2E

Para end-to-end (e2e), rode:
```bash
npx cypress open
```
Ou executar diretamente pelo terminal:

```bash
npx cypress run
```



