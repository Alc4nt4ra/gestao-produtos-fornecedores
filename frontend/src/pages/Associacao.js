import React, { useState, useEffect } from 'react';
import api from '../api';

function Associacao() {
  const [produtos, setProdutos] = useState([]);
  const [fornecedores, setFornecedores] = useState([]);
  const [associacoes, setAssociacoes] = useState([]);
  const [selectedProduto, setSelectedProduto] = useState('');
  const [selectedFornecedor, setSelectedFornecedor] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const resProd = await api.get('/produtos');
    const resForn = await api.get('/fornecedores');
    setProdutos(resProd.data);
    setFornecedores(resForn.data);
    
    // To list all associations, we'll fetch fornecedores for each product
    // (A simpler way would be an endpoint to list all associations directly)
    const allAssoc = [];
    for (const p of resProd.data) {
      const res = await api.get(`/produtos/${p.id}/fornecedores`);
      res.data.forEach(f => {
        allAssoc.push({ produto: p, fornecedor: f });
      });
    }
    setAssociacoes(allAssoc);
  };

  const handleAssociar = async () => {
    if (!selectedProduto || !selectedFornecedor) return;
    await api.post('/associar', { produtoId: selectedProduto, fornecedorId: selectedFornecedor });
    fetchData();
  };

  const handleDesassociar = async (pId, fId) => {
    await api.post('/desassociar', { produtoId: pId, fornecedorId: fId });
    fetchData();
  };

  return (
    <div>
      <h2>Associações</h2>
      <div className="row mb-4">
        <div className="col">
          <select className="form-select" value={selectedProduto} onChange={e => setSelectedProduto(e.target.value)}>
            <option value="">Selecione um Produto</option>
            {produtos.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
          </select>
        </div>
        <div className="col">
          <select className="form-select" value={selectedFornecedor} onChange={e => setSelectedFornecedor(e.target.value)}>
            <option value="">Selecione um Fornecedor</option>
            {fornecedores.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
          </select>
        </div>
        <div className="col">
          <button className="btn btn-success" onClick={handleAssociar}>Associar</button>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr><th>Produto</th><th>Fornecedor</th><th>Ações</th></tr>
        </thead>
        <tbody>
          {associacoes.map((a, i) => (
            <tr key={i}>
              <td>{a.produto.nome}</td><td>{a.fornecedor.nome}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDesassociar(a.produto.id, a.fornecedor.id)}>Desassociar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Associacao;
