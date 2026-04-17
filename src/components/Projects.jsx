import React from 'react';

function Projects() {
  // Array de objetos contendo seus projetos
  const projetos = [
    {
        titulo: "Modelagem de Banco de Dados",
        descricao: "Criação de Diagramas Entidade-Relacionamento (MER/DER) e scripts SQL para um sistema de gestão universitária.",
        tecnologias: "SQL, UML"
    },
    {
        titulo: "Automação Web",
        descricao: "Desenvolvimento de scripts para automação de tarefas rotineiras e extração de dados (Web Scraping).",
        tecnologias: "Python, Selenium"
    },
    {
        titulo: "Seminário: Estrutura Organizacional",
        descricao: "Pesquisa e estruturação de material técnico sobre Pejotização e métodos de gestão (OSM).",
        tecnologias: "Pesquisa, Apresentação"
    }
  ];

  return (
    <section id="projetos">
      <h2>Meus Projetos</h2>
      <div className="grid-container">
        {/* Renderização dinâmica dos projetos */}
        {projetos.map((projeto, index) => (
          <div className="card-projeto" key={index}>
            <h3>{projeto.titulo}</h3>
            <p>{projeto.descricao}</p>
            <br />
            <small><strong>Tecnologias:</strong> {projeto.tecnologias}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;