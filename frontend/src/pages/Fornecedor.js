import React, { useState, useEffect } from 'react';
import api from '../api';

function Fornecedor() {
  const [fornecedores, setFornecedores] = useState([]);
  const [form, setForm] = useState({ nome: '', cnpj: '', endereco: '', contato: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchFornecedores();
  }, []);

  const fetchFornecedores = async () => {
    const response = await api.get('/fornecedores');
    setFornecedores(response.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/fornecedores/${editingId}`, form);
    } else {
      await api.post('/fornecedores', form);
    }
    setForm({ nome: '', cnpj: '', endereco: '', contato: '' });
    setEditingId(null);
    fetchFornecedores();
  };

  const handleEdit = (f) => {
    setForm({ nome: f.nome, cnpj: f.cnpj, endereco: f.endereco, contato: f.contato });
    setEditingId(f.id);
  };

  const handleDelete = async (id) => {
    await api.delete(`/fornecedores/${id}`);
    fetchFornecedores();
  };

  return (
    <div>
      <h2>Fornecedores</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-2"><input className="form-control" name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required /></div>
        <div className="mb-2"><input className="form-control" name="cnpj" placeholder="CNPJ" value={form.cnpj} onChange={handleChange} /></div>
        <div className="mb-2"><input className="form-control" name="endereco" placeholder="Endereço" value={form.endereco} onChange={handleChange} /></div>
        <div className="mb-2"><input className="form-control" name="contato" placeholder="Contato" value={form.contato} onChange={handleChange} /></div>
        <button className="btn btn-primary" type="submit">{editingId ? 'Atualizar' : 'Cadastrar'}</button>
      </form>
      <table className="table">
        <thead>
          <tr><th>Nome</th><th>CNPJ</th><th>Contato</th><th>Ações</th></tr>
        </thead>
        <tbody>
          {fornecedores.map(f => (
            <tr key={f.id}>
              <td>{f.nome}</td><td>{f.cnpj}</td><td>{f.contato}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(f)}>Editar</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(f.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Fornecedor;
