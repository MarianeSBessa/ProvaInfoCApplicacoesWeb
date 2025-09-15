import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Inicio from './components/inicio';
import Multiplicar from './components/multiplicar';
import Dividir from './components/dividir';
import '../src/app.css';

const App = () => {
  return (
    <Router>
      <nav className="navigation">
        <Link to="/">Início</Link>
        <Link to="/multiplicar">Multiplicar</Link>
        <Link to="/dividir">Dividir</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/multiplicar" element={<Multiplicar />} />
        <Route path="/dividir" element={<Dividir />} />
      </Routes>
    </Router>
  );
};

export default App;