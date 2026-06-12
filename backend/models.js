const { DataTypes } = require('sequelize');
const sequelize = require('./database');

const Produto = sequelize.define('Produto', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nome: { type: DataTypes.STRING, allowNull: false },
  descricao: { type: DataTypes.TEXT },
  preco: { type: DataTypes.FLOAT },
  codigo_barras: { type: DataTypes.STRING }
});

const Fornecedor = sequelize.define('Fornecedor', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nome: { type: DataTypes.STRING, allowNull: false },
  cnpj: { type: DataTypes.STRING },
  endereco: { type: DataTypes.STRING },
  contato: { type: DataTypes.STRING }
});

const ProdutoFornecedor = sequelize.define('Produto_Fornecedor', {}, { timestamps: false });

Produto.belongsToMany(Fornecedor, { through: ProdutoFornecedor });
Fornecedor.belongsToMany(Produto, { through: ProdutoFornecedor });

module.exports = { sequelize, Produto, Fornecedor, ProdutoFornecedor };
