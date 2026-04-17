import React from 'react';
import Header from './components/Header';
import Projects from './components/Projects';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      
      <main>
        <section id="sobre">
          <h2>Sobre mim</h2>
          <p>Olá! Sou o Paulo, apaixonado por tecnologia, desenvolvimento web e modelagem de sistemas. Busco sempre criar soluções eficientes, estruturadas e inovadoras, aplicando as melhores práticas de mercado.</p>
        </section>

        <Projects />
      </main>

      <footer>
        <p>&copy; 2026 Paulo. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;