import { logo_light } from "../../data/projetos";
import { favicon_light, favicon_dark } from "../../data/projetos";
import { IoMoon, IoSunnySharp } from "react-icons/io5";
import "./Header.css";

function Header({ tema, alterarTema }) {
  return (
    <header className="cabecalho">
      <div className="cabecalho_id">
        <img
          className="cabecalho__logo"
          src={logo_light}
          alt="Logo Rafael Euclydes"
        />
        <a href="#">
          <p>Rafael Euclydes</p>
        </a>
      </div>

      <nav className="cabecalho__menu">
        <a href="#about">Sobre</a>
        <a href="#project">Projetos</a>
        <a href="#skill">Skills</a>
        <a href="#contact">Contato</a>
      </nav>

      <button className="cabecalho__btn" onClick={alterarTema}>
        {tema === "light" ? (
          <IoMoon className="cabecalho__icone" />
        ) : (
          <IoSunnySharp className="cabecalho__icone" />
        )}
      </button>
    </header>
  );
}

export default Header;
