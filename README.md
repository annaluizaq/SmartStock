
# SmartStock 📦

Sistema web de gerenciamento de estoque desenvolvido com Node.js, Express e PostgreSQL.

O SmartStock permite cadastrar produtos, controlar entradas e saídas, acompanhar movimentações e visualizar informações do estoque por meio de um dashboard.

## Tecnologias utilizadas

- Node.js
- Express
- PostgreSQL
- HTML5
- CSS3
- JavaScript
- Swagger

## Funcionalidades

### Produtos
- Cadastro de produtos.
- Listagem de produtos.
- Pesquisa de produtos.
- Edição de informações.
- Exclusão de produtos.

### Controle de estoque
- Registro de entradas.
- Registro de saídas.
- Atualização automática da quantidade em estoque.
- Bloqueio de saídas superiores ao estoque disponível.
- Histórico de movimentações.

### Dashboard
- Total de produtos cadastrados.
- Quantidade total em estoque.
- Identificação de produtos com estoque baixo.
- Exibição das movimentações recentes.

### API
- API REST desenvolvida com Express.
- Integração com PostgreSQL.
- Documentação das rotas com Swagger.
- Tratamento básico de erros.

## Estrutura do projeto

```text
smartstock-completo/
├── database/
│   └── schema.sql
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Requisitos para instalação

- Node.js instalado.
- PostgreSQL instalado e em execução.
- VS Code ou outro editor de código.

## Instalação

1. Abra a pasta do projeto no VS Code.
2. No terminal, execute:

```bash
npm install
```

3. Crie um banco de dados PostgreSQL chamado `smartstock`.
4. No pgAdmin, abra o arquivo `database/schema.sql` e execute o conteúdo.
5. Copie o arquivo `.env.example` e crie um arquivo chamado `.env`.
6. Configure a conexão com seu PostgreSQL:

```env
PORT=3000
DATABASE_URL=postgresql://postgres:SUA_SENHA@localhost:5432/smartstock
```

Substitua `SUA_SENHA` pela senha local do PostgreSQL. Não compartilhe esse arquivo.

## Executar o projeto

No terminal, execute:

```bash
npm start
```

Depois, acesse:

- **Sistema:** http://localhost:3000
- **Swagger:** http://localhost:3000/api-docs
- **Saúde da API:** http://localhost:3000/api/health

## Banco de dados

O sistema utiliza PostgreSQL com duas tabelas principais:

- `products`: armazena os dados dos produtos.
- `movements`: registra as entradas e saídas de estoque.

O relacionamento entre elas é de um para muitos (1:N).

## Desenvolvedores

Projeto desenvolvido como atividade do Programa de Estágio de Férias – Desenvolvimento de Software (DEV).

## Status do projeto

Projeto desenvolvido com funcionalidades de gerenciamento de produtos, controle de estoque, dashboard e integração com banco de dados.
