import foto_perfil from "../../assets/perfil.png";
import {
  IoLogoLinkedin,
  IoLogoGithub,
  IoNewspaperOutline,
} from "react-icons/io5";
import "./Hero.css";

function Hero() {
  return (
    <main className="container">
      <section className="hero">
        <div className="hero__textos">
          <p id="hero--ola">Olá, eu sou</p>
          <h1>
            Rafael <span className="hero--sobrenome">Euclydes</span>
          </h1>
          <h2>Desenvolvedor em formação |</h2>

          <p>
            Da Biologia para o Software. <br />
            Transformando curiosidade em código e construindo <br />
            experiências digitais
          </p>
          <div className="hero__botoes">
            <a href="https://github.com/rafaeuclydes" target="_blank">
              <IoLogoGithub className="hero__icone" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/rafael-euclydes-299212254"
              target="_blank"
            >
              <IoLogoLinkedin className="hero__icone" />
              LinkedIn
            </a>
            <a
              href="/Rafael_Euclydes_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IoNewspaperOutline className="hero__icone" />
              Currículo
            </a>
          </div>
        </div>
        <div className="hero__imagem">
          <div className="hero-circle"></div>

          <div className="hero-glow hero-glow-purple"></div>
          <div className="hero-glow hero-glow-blue"></div>

          <div className="hero-dots"></div>

          <span className="hero-dot dot1"></span>
          <span className="hero-dot dot2"></span>
          <span className="hero-dot dot3"></span>
          <span className="hero-dot dot4"></span>

          <img src={foto_perfil} alt="Foto de perfil" />
        </div>
      </section>
    </main>
  );
}

export default Hero;
