import React from "react";
import {
  IoLogoGithub,
  IoArrowForwardOutline,
  IoArrowForwardCircle,
} from "react-icons/io5";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import "./Projects.css";
import "./Cards.css";
import miaucat from "../../assets/miaudex.png";

function Cards({
  id,
  imagem,
  url,
  texto_imagem,
  titulo,
  descricao,
  tecnologias,
  codigo,
}) {
  return (
    <article className="projects__card">
      <div className="card">
        <div className="card__imagem">
          <img src={imagem} alt={texto_imagem} />
          <a href={url} target="_blank" className="card__icone">
            <IoArrowForwardCircle className="icone" />
          </a>
        </div>
        <div className="card__texto">
          <h2>{titulo}</h2>
          <p>{descricao}</p>
          <div className="card__tecnologias">
            {tecnologias.map((tecnologia) => (
              <span key={tecnologia}>{tecnologia}</span>
            ))}
          </div>
          <footer className="card__footer">
            <a href={codigo} target="_blank">
              <IoLogoGithub className="icone__card" />
              Código
            </a>
          </footer>
        </div>
      </div>
    </article>
  );
}

export default Cards;
