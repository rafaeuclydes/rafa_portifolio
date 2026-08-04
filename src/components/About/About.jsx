import React from "react";
import { FaUserAstronaut } from "react-icons/fa";

import { GiSkills } from "react-icons/gi";
import {
  IoLogoHtml5,
  IoLogoCss3,
  IoLogoJavascript,
  IoLogoReact,
  IoLogoNodejs,
  IoLogoPython,
  IoLogoGithub,
  IoCodeSlashSharp,
} from "react-icons/io5";
import { FaGitAlt } from "react-icons/fa";

import "./About.css";

function About() {
  return (
    <>
      <section id="about" className="about">
        <article className="about__description">
          <h2>
            <FaUserAstronaut className="about__icone" />
            Sobre mim...
          </h2>

          <hr />
          <p>
            Desenvolvedor em formação e estudante de Engenharia de Software,
            apaixonado por tecnologia e por transformar ideias em soluções.
            Estou em constante aprendizado, desenvolvendo projetos práticos e
            buscando criar aplicações modernas e bem estruturadas.
          </p>
        </article>
        <article id="skill" className="about__skills">
          <h2>
            <IoCodeSlashSharp className="about__icone" />
            Skills
          </h2>
          <hr />
          <article className="skills">
            <span>
              <IoLogoHtml5 className="skill__icone" /> HTML
            </span>
            <span>
              <IoLogoCss3 className="skill__icone" />
              CSS
            </span>
            <span>
              <IoLogoJavascript className="skill__icone" />
              JavaScript
            </span>
            <span>
              <IoLogoReact className="skill__icone" />
              React
            </span>
            <span>
              <IoLogoGithub className="skill__icone" />
              GitHub
            </span>
            <span>
              <IoLogoNodejs className="skill__icone" />
              NodeJS
            </span>
            <span>
              <IoLogoPython className="skill__icone" />
              Python
            </span>
            <span>
              <FaGitAlt className="skill__icone" />
              Git
            </span>
          </article>
        </article>
      </section>
    </>
  );
}

export default About;
