const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const { ProdutoController, FornecedorController, AssociacaoController } = require('./controllers');

const app = express();
app.use(cors());
app.use(express.json());

// Rotas de Produto
app.post('/produtos', ProdutoController.create);
app.get('/produtos', ProdutoController.getAll);
app.get('/produtos/:id', ProdutoController.getOne);
app.put('/produtos/:id', ProdutoController.update);
app.delete('/produtos/:id', ProdutoController.delete);

// Rotas de Fornecedor
app.post('/fornecedores', FornecedorController.create);
app.get('/fornecedores', FornecedorController.getAll);
app.get('/fornecedores/:id', FornecedorController.getOne);
app.put('/fornecedores/:id', FornecedorController.update);
app.delete('/fornecedores/:id', FornecedorController.delete);

// Rotas de Associação
app.post('/associar', AssociacaoController.associar);
app.post('/desassociar', AssociacaoController.desassociar);
app.get('/produtos/:id/fornecedores', AssociacaoController.listarFornecedoresDeProduto);
app.get('/fornecedores/:id/produtos', AssociacaoController.listarProdutosDeFornecedor);

const PORT = 3000;

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
});
