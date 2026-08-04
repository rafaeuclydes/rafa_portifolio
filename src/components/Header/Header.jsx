import { useState } from "react";
import { logo_light } from "../../data/projetos";
import { favicon_light, favicon_dark } from "../../data/projetos";
import { linksHeader } from "../../data/projetos";
import { IoMoon, IoSunnySharp, IoMenu, IoClose } from "react-icons/io5";
import "./Header.css";

function Header({ tema, alterarTema }) {
  const [menuAberto, setMenuAberto] = useState(false);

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

      <nav className={menuAberto ? "cabecalho__menu ativo" : "cabecalho__menu"}>
        {linksHeader.map((link) => (
          <a
            key={link.destino}
            href={link.destino}
            onClick={() => setMenuAberto(false)}
          >
            {link.nome}
          </a>
        ))}
      </nav>

      <div className="cabecalho__acoes">
        <button
          className="hamburger"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          {menuAberto ? (
            <IoClose className="menu__icone" />
          ) : (
            <IoMenu className="menu__icone" />
          )}
        </button>

        <button className="cabecalho__btn" onClick={alterarTema}>
          {tema === "light" ? (
            <IoMoon className="cabecalho__icone" />
          ) : (
            <IoSunnySharp className="cabecalho__icone" />
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
