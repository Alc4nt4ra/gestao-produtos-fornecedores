# Projeto Integrador: Sistema de Gestão de Produtos e Fornecedores

Este repositório contém o código-fonte de um sistema completo (Full Stack) para o gerenciamento de produtos, fornecedores e suas respectivas associações, desenvolvido como parte das atividades do curso de Tecnologia em Análise e Desenvolvimento de Sistemas.

## 1. Arquitetura do Projeto

O sistema foi concebido utilizando a arquitetura cliente-servidor, dividida em duas camadas principais:

*   **Backend (Servidor):** Desenvolvido em **Node.js** com o framework **Express**. Utiliza o ORM **Sequelize** para a abstração do banco de dados **SQLite**, implementando uma relação de cardinalidade Muitos-para-Muitos (N:M) entre as entidades.
*   **Frontend (Cliente):** Desenvolvido em **React.js**. A interface consome a API RESTful através da biblioteca **Axios** e utiliza o **React Router** para a navegação entre as páginas.

## 2. Requisitos de Sistema

Para a execução local, é necessário ter instalado:
*   [Node.js](https://nodejs.org/) (Versão LTS recomendada)
*   Gerenciador de pacotes `npm` (instalado automaticamente com o Node)

## 3. Estrutura de Pastas

```text
/
├── backend/          # API REST, Modelos e Banco de Dados SQLite
└── frontend/         # Aplicação Single Page Application (SPA) em React
```

## 4. Procedimentos de Execução

Para subir o projeto localmente, siga os passos abaixo em terminais separados:

### Passo 1: Inicializando o Backend
1. Navegue até a pasta do servidor:
   ```bash
   cd backend
   ```
2. Instale as dependências (caso ainda não tenha feito):
   ```bash
   npm install
   ```
3. Inicie o servidor:
   ```bash
   node app.js
   ```
   *O servidor estará disponível em http://localhost:3000.*

### Passo 2: Inicializando o Frontend
1. Abra um **novo terminal** e navegue até a pasta da interface:
   ```bash
   cd frontend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie a aplicação (configurando a porta para evitar conflitos):
   *No Windows (CMD):*
   ```cmd
   set PORT=3001 && npm start
   ```
   *No Windows (PowerShell):*
   ```powershell
   $env:PORT=3001; npm start
   ```
   *O navegador abrirá automaticamente em http://localhost:3001.*

## 5. Endpoints da API (Documentação Técnica)

### Produtos
* `GET /produtos`: Lista todos os produtos.
* `POST /produtos`: Cadastra um novo produto.
* `PUT /produtos/:id`: Atualiza dados de um produto existente.
* `DELETE /produtos/:id`: Remove um produto.

### Fornecedores
* `GET /fornecedores`: Lista todos os fornecedores.
* `POST /fornecedores`: Cadastra um novo fornecedor.

### Associações (N:M)
* `POST /associar`: Vincula um produto a um fornecedor.
* `POST /desassociar`: Remove o vínculo entre produto e fornecedor.
* `GET /produtos/:id/fornecedores`: Lista fornecedores de um produto específico.

## 6. Tecnologias Utilizadas
*   **Linguagem:** JavaScript (ES6+)
*   **Banco de Dados:** SQLite (Relacional)
*   **Interface:** React + Bootstrap (CSS)
*   **Comunicação:** Axios (HTTP Client)
