import { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  const [tema, setTema] = useState(() => {
    const salvo = localStorage.getItem("tema") || "light";

    if (salvo) return salvo;

    const preferenciaEscuro = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    if (preferenciaEscuro) return "dark";

    return "light";
  });

  function alterarTema() {
    setTema((t) => (t === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", tema);
    localStorage.setItem("tema", tema);
  });
  return (
    <>
      <Header tema={tema} alterarTema={alterarTema} />
      <main className="conteudo">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
