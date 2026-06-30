# Projeto1Web

## Descrição do projeto

Este projeto é uma aplicação web simples em HTML e CSS para cadastro e login de comércios locais na cidade de Ibiporã, Paraná. A solução inclui:

- Página de cadastro com pelo menos cinco campos de formulário.
- Página de login com e-mail e senha.
- Página principal demonstrando o propósito do projeto.
- Currículo em página separada com estilo próprio.

A proposta é permitir que empreendimentos locais sejam registrados e divulgados por meio de um portal visualmente agradável.

## Estrutura do projeto

```
ProjetoWeb/
├── figuras/                 # Imagens e recursos visuais do projeto
├── páginas/                 # Páginas HTML e arquivos CSS do projeto
│   ├── cadastro.html        # Página de cadastro de comércio
│   ├── curriculo.html       # Página de currículo de Eduardo Consalter Diniz
│   ├── index.html           # Página principal do portal
│   ├── login.html           # Página de login do usuário
│   ├── styles.css           # Estilo principal do site
│   └── styles_curriculo.css # Estilo específico para o currículo
└── README.md                # Documentação do projeto
```

### Arquivos principais

- `páginas/cadastro.html`: formulário de cadastro com campos de nome, e-mail, telefone, cidade, categoria, senha e aceite de termos.
- `páginas/login.html`: formulário de login com e-mail e senha.
- `páginas/index.html`: página principal com cabeçalho, rodapé, navegação, ícones, imagens, textos e links.
- `páginas/curriculo.html`: currículo pessoal com foto, informações de contato, habilidades, educação e links.
- `páginas/styles.css`: CSS global do projeto, aplicado às páginas principais.
- `páginas/styles_curriculo.css`: CSS específico para o currículo.


> Projeto desenvolvido como trabalho acadêmico para registro de comércios locais de Ibiporã-PR.


# Projeto2Web

## Descrição do projeto

Este projeto é uma aplicação web desenvolvida para a disciplina de engenharia da computação. O objetivo é demonstrar o uso das APIs DOM e Web Storage do navegador para cadastrar usuários, armazenar os dados localmente e exibir uma lista dinâmica na interface.

A aplicação conta com uma página principal (`index.html`) e uma página de administração (`adm.html`) onde é possível cadastrar usuários por meio de um formulário com campos para nome e e-mail. Os dados são salvos no `localStorage` do navegador e exibidos em uma lista logo abaixo do formulário.

## Funcionalidades

- Cadastro de novos usuários com nome e e-mail.
- Armazenamento de usuários no `localStorage` do navegador.
- Exibição da lista de usuários cadastrados com a data do cadastro.
- Limpeza dos campos do formulário.
- Exclusão de um único usuário, com confirmação do usuário.
- Exclusão de todos os usuários, com confirmação do usuário.
- Pesquisa de usuários por nome ou e-mail, filtrando a lista exibida.

## Estrutura do projeto

- `index.html` - Página inicial do projeto, com o menu de navegação para `Adm`.
- `adm.html` - Página de administração para cadastro de usuários e gerenciamento da lista.
- `style.css` - Estilos CSS aplicados às páginas, seguindo o padrão visual do Projeto1Web.
- `script.js` - Script JavaScript responsável pela manipulação do DOM, cadastro de usuários, busca e persistência em `localStorage`.

## Como usar

1. Abra o arquivo `adm.html` no navegador.
2. Preencha os campos `Nome do usuário` e `E-mail`.
3. Clique em `Cadastrar` para inserir o usuário na lista.
4. A lista de usuários aparecerá abaixo do formulário.
5. Use o botão `Limpar campos` para apagar os dados do formulário.
6. Use a pesquisa para filtrar a lista por nome ou e-mail.
7. Use `Excluir` para remover um usuário específico.
8. Use `Excluir todos` para remover toda a lista.

## Autor

- Eduardo Consalter Diniz
