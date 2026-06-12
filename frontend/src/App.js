import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Produto from './pages/Produto';
import Fornecedor from './pages/Fornecedor';
import Associacao from './pages/Associacao';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/">Projeto Integrador</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/produtos">Produtos</Link>
            <Link className="nav-link" to="/fornecedores">Fornecedores</Link>
            <Link className="nav-link" to="/associacao">Associações</Link>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/produtos" element={<Produto />} />
          <Route path="/fornecedores" element={<Fornecedor />} />
          <Route path="/associacao" element={<Associacao />} />
          <Route path="/" element={<h1>Bem-vindo ao Gerenciamento de Produtos e Fornecedores</h1>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
