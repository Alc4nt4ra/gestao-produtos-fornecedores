const { Produto, Fornecedor } = require('./models');

exports.ProdutoController = {
  create: async (req, res) => {
    try {
      const produto = await Produto.create(req.body);
      res.status(201).json(produto);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
  getAll: async (req, res) => {
    try {
      const produtos = await Produto.findAll();
      res.json(produtos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getOne: async (req, res) => {
    try {
      const produto = await Produto.findByPk(req.params.id);
      if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
      res.json(produto);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  update: async (req, res) => {
    try {
      const produto = await Produto.findByPk(req.params.id);
      if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
      await produto.update(req.body);
      res.json(produto);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
  delete: async (req, res) => {
    try {
      const produto = await Produto.findByPk(req.params.id);
      if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
      await produto.destroy();
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

exports.FornecedorController = {
  create: async (req, res) => {
    try {
      const fornecedor = await Fornecedor.create(req.body);
      res.status(201).json(fornecedor);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
  getAll: async (req, res) => {
    try {
      const fornecedores = await Fornecedor.findAll();
      res.json(fornecedores);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getOne: async (req, res) => {
    try {
      const fornecedor = await Fornecedor.findByPk(req.params.id);
      if (!fornecedor) return res.status(404).json({ error: 'Fornecedor não encontrado' });
      res.json(fornecedor);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  update: async (req, res) => {
    try {
      const fornecedor = await Fornecedor.findByPk(req.params.id);
      if (!fornecedor) return res.status(404).json({ error: 'Fornecedor não encontrado' });
      await fornecedor.update(req.body);
      res.json(fornecedor);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
  delete: async (req, res) => {
    try {
      const fornecedor = await Fornecedor.findByPk(req.params.id);
      if (!fornecedor) return res.status(404).json({ error: 'Fornecedor não encontrado' });
      await fornecedor.destroy();
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

exports.AssociacaoController = {
  associar: async (req, res) => {
    try {
      const { produtoId, fornecedorId } = req.body;
      const produto = await Produto.findByPk(produtoId);
      const fornecedor = await Fornecedor.findByPk(fornecedorId);
      if (!produto || !fornecedor) return res.status(404).json({ error: 'Produto ou Fornecedor não encontrado' });
      await produto.addFornecedor(fornecedor);
      res.status(200).json({ message: 'Associação realizada com sucesso' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  desassociar: async (req, res) => {
    try {
      const { produtoId, fornecedorId } = req.body;
      const produto = await Produto.findByPk(produtoId);
      const fornecedor = await Fornecedor.findByPk(fornecedorId);
      if (!produto || !fornecedor) return res.status(404).json({ error: 'Produto ou Fornecedor não encontrado' });
      await produto.removeFornecedor(fornecedor);
      res.status(200).json({ message: 'Desassociação realizada com sucesso' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  listarFornecedoresDeProduto: async (req, res) => {
    try {
      const produto = await Produto.findByPk(req.params.id, { include: Fornecedor });
      if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
      res.json(produto.Fornecedors);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  listarProdutosDeFornecedor: async (req, res) => {
    try {
      const fornecedor = await Fornecedor.findByPk(req.params.id, { include: Produto });
      if (!fornecedor) return res.status(404).json({ error: 'Fornecedor não encontrado' });
      res.json(fornecedor.Produtos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};
