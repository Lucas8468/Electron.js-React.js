import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';

export default function App() {
  const [segundos, setSegundos] = useState(0);
  const [ativo, setAtivo] = useState(false);

  useEffect(() => {
    let intervalo = null;
    if (ativo) {
      intervalo = setInterval(() => {
        setSegundos((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(intervalo);
  }, [ativo]);
  
  const nyne = () => {
    document.body.style.textShadow = '2px 2px 10px rgba(0,0,0,0.5)';
    document.body.style.transition = '1s';
  };

  const resetar = () => {
    setSegundos(0);
    setAtivo(false);
    document.body.style.textShadow = '0px 0px 0px black';
  };

  return (
    <>
      <div className="container">
        <h1 className='Cronometro'>Cronômetro: {segundos}s</h1>
      </div>
      
      <button onMouseOver={nyne} className='Resetar' onClick={resetar}>
        Resetar
      </button>

      <button className='Iniciar' onClick={() => setAtivo(!ativo)}>
        {ativo ? 'Pausar' : 'Iniciar'}
      </button>
    </>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
