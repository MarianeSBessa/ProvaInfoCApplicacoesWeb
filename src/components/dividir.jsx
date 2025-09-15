import React, { useState } from 'react';
import '../styles/dividir.scss';

const Dividir = () => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [resultado, setResultado] = useState(0);

  const handleDividir = () => {
    if (parseFloat(num2) === 0) {
      setResultado('Não é possível dividir por zero!');
    } else {
      const res = parseFloat(num1) / parseFloat(num2);
      setResultado(res);
    }
  };

  return (
    <div className="dividir-page">
      <h2>Exercício B - Divisão</h2>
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
        <button onClick={handleDividir}>Calcular</button>
      </div>
      <p>Resultado: {resultado}</p>
    </div>
  );
};

export default Dividir;
