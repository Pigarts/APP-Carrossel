import React from 'react';
import { GlobalStyles } from './styles/globalStyles';
import { Router } from './routes/router';
import { CarouselProvider } from './hooks/carrossel';

// Esta é uma simplificação - na prática você teria roteamento
// Para este exemplo, vamos supor que temos uma maneira de saber qual página mostrar
const App: React.FC = () => {
  // Em um app real, você teria roteamento ou estado para determinar qual página mostrar
  // Por enquanto, vamos mostrar o Manager como padrão

  return (
    <>
      <CarouselProvider>
      <GlobalStyles />
      <Router/>
      </CarouselProvider>
    </>
  );
};

export default App;