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
