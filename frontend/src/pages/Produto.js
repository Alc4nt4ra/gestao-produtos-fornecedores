import React, { useState, useEffect } from 'react';
import api from '../api';

function Produto() {
  const [produtos, setProdutos] = useState([]);
  const [form, setForm] = useState({ nome: '', descricao: '', preco: '', codigo_barras: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProdutos();
  }, []);

  const fetchProdutos = async () => {
    const response = await api.get('/produtos');
    setProdutos(response.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/produtos/${editingId}`, form);
    } else {
      await api.post('/produtos', form);
    }
    setForm({ nome: '', descricao: '', preco: '', codigo_barras: '' });
    setEditingId(null);
    fetchProdutos();
  };

  const handleEdit = (p) => {
    setForm({ nome: p.nome, descricao: p.descricao, preco: p.preco, codigo_barras: p.codigo_barras });
    setEditingId(p.id);
  };

  const handleDelete = async (id) => {
    await api.delete(`/produtos/${id}`);
    fetchProdutos();
  };

  return (
    <div>
      <h2>Produtos</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-2"><input className="form-control" name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required /></div>
        <div className="mb-2"><input className="form-control" name="descricao" placeholder="Descrição" value={form.descricao} onChange={handleChange} /></div>
        <div className="mb-2"><input className="form-control" name="preco" type="number" step="0.01" placeholder="Preço" value={form.preco} onChange={handleChange} /></div>
        <div className="mb-2"><input className="form-control" name="codigo_barras" placeholder="Código de Barras" value={form.codigo_barras} onChange={handleChange} /></div>
        <button className="btn btn-primary" type="submit">{editingId ? 'Atualizar' : 'Cadastrar'}</button>
      </form>
      <table className="table">
        <thead>
          <tr><th>Nome</th><th>Descrição</th><th>Preço</th><th>Ações</th></tr>
        </thead>
        <tbody>
          {produtos.map(p => (
            <tr key={p.id}>
              <td>{p.nome}</td><td>{p.descricao}</td><td>{p.preco}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(p)}>Editar</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Produto;
