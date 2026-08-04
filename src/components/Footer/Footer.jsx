import { logo_light } from "../../data/projetos";
import { IoLogoLinkedin, IoLogoGithub } from "react-icons/io5";
import { BiLogoGmail } from "react-icons/bi";
import "./Footer.css";

function Footer() {
  return (
    <footer className="rodape">
      <div className="rodape__id">
        <img
          className="rodape__logo"
          src={logo_light}
          alt="Logo Rafael Euclydes"
        />
        <p>&copy; 2026 Rafael Euclydes. Todos os direitos reservados.</p>
      </div>
      <div className="rodape__contatos">
        <IoLogoLinkedin className="rodape__icone" />
        <IoLogoGithub className="rodape__icone" />
        <BiLogoGmail className="rodape__icone" />
      </div>
    </footer>
  );
}

export default Footer;
