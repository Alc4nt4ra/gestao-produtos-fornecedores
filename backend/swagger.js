const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Gestão de Produtos e Fornecedores',
      version: '1.0.0',
      description: 'API REST para gerenciamento de produtos, fornecedores e suas associações.',
    },
    tags: [
      { name: 'Produtos', description: 'Operações com produtos' },
      { name: 'Fornecedores', description: 'Operações com fornecedores' },
      { name: 'Associações', description: 'Associação entre produtos e fornecedores' },
    ],
    components: {
      schemas: {
        Produto: {
          type: 'object',
          properties: {
            id:            { type: 'integer', example: 1 },
            nome:          { type: 'string',  example: 'Arroz Integral' },
            descricao:     { type: 'string',  example: 'Pacote 1kg' },
            preco:         { type: 'number',  example: 8.50 },
            codigo_barras: { type: 'string',  example: '7891234567890' },
          },
        },
        ProdutoInput: {
          type: 'object',
          required: ['nome'],
          properties: {
            nome:          { type: 'string',  example: 'Arroz Integral' },
            descricao:     { type: 'string',  example: 'Pacote 1kg' },
            preco:         { type: 'number',  example: 8.50 },
            codigo_barras: { type: 'string',  example: '7891234567890' },
          },
        },
        Fornecedor: {
          type: 'object',
          properties: {
            id:       { type: 'integer', example: 1 },
            nome:     { type: 'string',  example: 'Fornecedor ABC' },
            cnpj:     { type: 'string',  example: '12.345.678/0001-90' },
            endereco: { type: 'string',  example: 'Rua das Flores, 123' },
            contato:  { type: 'string',  example: '(11) 99999-9999' },
          },
        },
        FornecedorInput: {
          type: 'object',
          required: ['nome'],
          properties: {
            nome:     { type: 'string', example: 'Fornecedor ABC' },
            cnpj:     { type: 'string', example: '12.345.678/0001-90' },
            endereco: { type: 'string', example: 'Rua das Flores, 123' },
            contato:  { type: 'string', example: '(11) 99999-9999' },
          },
        },
        AssociacaoInput: {
          type: 'object',
          required: ['produtoId', 'fornecedorId'],
          properties: {
            produtoId:    { type: 'integer', example: 1 },
            fornecedorId: { type: 'integer', example: 1 },
          },
        },
        Mensagem: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Operação realizada com sucesso' },
          },
        },
        Erro: {
          type: 'object',
          properties: {
            error: { type: 'string', example: 'Mensagem de erro' },
          },
        },
      },
    },
    paths: {
      '/produtos': {
        get: {
          tags: ['Produtos'],
          summary: 'Listar todos os produtos',
          responses: {
            200: { description: 'Lista de produtos', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Produto' } } } } },
          },
        },
        post: {
          tags: ['Produtos'],
          summary: 'Cadastrar um novo produto',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProdutoInput' } } } },
          responses: {
            201: { description: 'Produto criado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Produto' } } } },
            400: { description: 'Dados inválidos', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
      },
      '/produtos/{id}': {
        get: {
          tags: ['Produtos'],
          summary: 'Buscar produto por ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Produto encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Produto' } } } },
            404: { description: 'Produto não encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
        put: {
          tags: ['Produtos'],
          summary: 'Atualizar produto por ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProdutoInput' } } } },
          responses: {
            200: { description: 'Produto atualizado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Produto' } } } },
            404: { description: 'Produto não encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
        delete: {
          tags: ['Produtos'],
          summary: 'Excluir produto por ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            204: { description: 'Produto excluído' },
            404: { description: 'Produto não encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
      },
      '/fornecedores': {
        get: {
          tags: ['Fornecedores'],
          summary: 'Listar todos os fornecedores',
          responses: {
            200: { description: 'Lista de fornecedores', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Fornecedor' } } } } },
          },
        },
        post: {
          tags: ['Fornecedores'],
          summary: 'Cadastrar um novo fornecedor',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/FornecedorInput' } } } },
          responses: {
            201: { description: 'Fornecedor criado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Fornecedor' } } } },
            400: { description: 'Dados inválidos', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
      },
      '/fornecedores/{id}': {
        get: {
          tags: ['Fornecedores'],
          summary: 'Buscar fornecedor por ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Fornecedor encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Fornecedor' } } } },
            404: { description: 'Fornecedor não encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
        put: {
          tags: ['Fornecedores'],
          summary: 'Atualizar fornecedor por ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/FornecedorInput' } } } },
          responses: {
            200: { description: 'Fornecedor atualizado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Fornecedor' } } } },
            404: { description: 'Fornecedor não encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
        delete: {
          tags: ['Fornecedores'],
          summary: 'Excluir fornecedor por ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            204: { description: 'Fornecedor excluído' },
            404: { description: 'Fornecedor não encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
      },
      '/associar': {
        post: {
          tags: ['Associações'],
          summary: 'Associar um produto a um fornecedor',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/AssociacaoInput' } } } },
          responses: {
            200: { description: 'Associação realizada', content: { 'application/json': { schema: { $ref: '#/components/schemas/Mensagem' } } } },
            404: { description: 'Produto ou fornecedor não encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
      },
      '/desassociar': {
        post: {
          tags: ['Associações'],
          summary: 'Remover associação entre produto e fornecedor',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/AssociacaoInput' } } } },
          responses: {
            200: { description: 'Desassociação realizada', content: { 'application/json': { schema: { $ref: '#/components/schemas/Mensagem' } } } },
            404: { description: 'Produto ou fornecedor não encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
      },
      '/produtos/{id}/fornecedores': {
        get: {
          tags: ['Associações'],
          summary: 'Listar fornecedores de um produto',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Lista de fornecedores do produto', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Fornecedor' } } } } },
            404: { description: 'Produto não encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
      },
      '/fornecedores/{id}/produtos': {
        get: {
          tags: ['Associações'],
          summary: 'Listar produtos de um fornecedor',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Lista de produtos do fornecedor', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Produto' } } } } },
            404: { description: 'Fornecedor não encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } },
          },
        },
      },
    },
  },
  apis: [],
};

module.exports = swaggerJsdoc(options);
