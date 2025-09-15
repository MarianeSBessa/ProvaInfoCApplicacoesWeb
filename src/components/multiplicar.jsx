import React, { useState } from 'react';
import '../styles/multiplicar.scss';

const Multiplicar = () => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [resultado, setResultado] = useState(0);

  const handleMultiplicar = () => {
    const res = parseFloat(num1) * parseFloat(num2);
    setResultado(res);
  };

  return (
    <div className="multiplicar-page">
      <h2>Exercício A - Multiplicação</h2>
      <div className="inputs-container">
        <input
          type="number"
          placeholder="Número 1"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Número 2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
        <button onClick={handleMultiplicar}>Calcular</button>
      </div>
      <p>Resultado: {resultado}</p>
    </div>
  );
};

export default Multiplicar;