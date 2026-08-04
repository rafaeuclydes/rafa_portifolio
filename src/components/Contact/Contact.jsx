import { IoLogoWhatsapp, IoArrowForward } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import aviao from "../../assets/aviao.png";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contatos">
      <div className="contatos__textos">
        <h3>Vamos conversar?</h3>
        <h2>Contato</h2>
        <hr />
        <p>Estou em busca de oportunidades e aberto a novos desafios</p>
      </div>
      <div className="contatos__links">
        <div className="enfeite">
          <a
            href="https://wa.me/5541997689767?text=Olá%20Rafael!%20Vi%20seu%20portfólio%20e%20gostaria%20de%20conversar"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IoLogoWhatsapp className="contatos_icone" /> WhatsApp
            <IoArrowForward className="contatos_icone" />
          </a>
          <a href="mailto:rafael.euclydes@gmail.com">
            <MdOutlineEmail className="contatos_icone" />
            rafael.euclydes@gmail.com
            <IoArrowForward className="contatos_icone" />
          </a>
        </div>
      </div>

      <div className="enfeite">
        <div className="contatos__imagem">
          <img src={aviao} alt="Imagem de aviao de papel" />
          <p>Responderei o mais rápido possível!</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
