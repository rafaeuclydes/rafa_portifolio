import React from "react";
import { projetos } from "../../data/projetos";
import Card from "./Cards";
import { IoLogoGithub } from "react-icons/io5";
import "./Projects.css";

function Projects() {
  return (
    <main id="project" className="projects">
      <div className="projects__principal">
        <div className="projects__textos">
          <p>Meus trabalhos</p>
          <h2>Projetos</h2>
          <hr />
        </div>
        <a
          href="https://github.com/rafaeuclydes?tab=repositories"
          target="_blank"
        >
          <IoLogoGithub className="projects__icone" />
          Ver todos no GitHub
        </a>
      </div>
      <section className="projects__cards">
        {projetos.map((projetos) => (
          <Card
            key={projetos.id}
            imagem={projetos.imagem}
            alt={projetos.texto_imagem}
            url={projetos.url}
            titulo={projetos.titulo}
            descricao={projetos.descricao}
            tecnologias={projetos.tecnologias}
            codigo={projetos.codigo}
          />
        ))}
      </section>
    </main>
  );
}

export default Projects;
