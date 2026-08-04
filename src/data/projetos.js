import logo_light from "../assets/logo_claro.png";
import favicon_light from "../assets/light.svg";
import favicon_dark from "../assets/dark.svg";

export { logo_light, favicon_light, favicon_dark };

import miaudex from "../assets/miaudex.png";
import noz from "../assets/noz.png";
import sentinel from "../assets/sentinel.png";
import mulheres from "../assets/mulheres.png";
import bio from "../assets/bio.png";
import api from "../assets/api.png";

export const projetos = [
  {
    id: 1,
    imagem: miaudex,
    texto_imagem: "Imagem resumo do Miaudex",
    url: "https://rafaeuclydes.github.io/miaudex/",
    titulo: "MiauDex",
    descricao:
      "Catálogo interativo de raças de gatos inspirado em uma Pokédex, consumindo dados da TheCatAPI para exibir informações detalhadas.",
    tecnologias: ["Javascript", "HTML", "CSS"],
    codigo: "https://github.com/rafaeuclydes/miaudex",
  },

  {
    id: 2,
    imagem: noz,
    texto_imagem: "Imagem da marca Noz",
    url: "https://github.com/rafaeuclydes/project_noz",
    titulo: "NOZ",
    descricao:
      "Landing page para uma marca de granolas artesanais, com foco em apresentar produtos e fortalecer a identidade da marca.",
    tecnologias: ["Javascript", "HTML", "CSS", "React"],
    codigo: "https://github.com/rafaeuclydes/project_noz",
  },

  {
    id: 3,
    imagem: sentinel,
    texto_imagem: "Imagem resumo do Daily Sentinel",
    url: "https://github.com/rafaeuclydes/daily_sentinel",
    titulo: "Daily Sentinel",
    descricao:
      "Portal de notícias fictício inspirado no universo Marvel, criado para simular a experiência de leitura de um jornal digital moderno.",
    tecnologias: ["Javascript", "HTML", "CSS"],
    codigo: "https://github.com/rafaeuclydes/daily_sentinel",
  },

  {
    id: 4,
    imagem: mulheres,
    texto_imagem: "Imagem resumo do Dicionário de mulheres negras",
    url: "https://rafaeuclydes.github.io/projeto_programaria/",
    titulo: "Dicionário de Mulheres Negras",
    descricao:
      "Projeto educativo que reúne mulheres negras que marcaram a história do Brasil e do mundo, tornando suas trajetórias mais acessíveis e conhecidas.",
    tecnologias: ["Javascript", "HTML", "CSS"],
    codigo: "https://github.com/rafaeuclydes/projeto_programaria",
  },

  {
    id: 5,
    imagem: api,
    texto_imagem: "Imagem da API em Python",
    url: "https://github.com/rafaeuclydes/api-test-defensoria",
    titulo: "API de Consulta de Tapetes",
    descricao:
      "API desenvolvida para consultar preços de tapetes a partir de uma data informada, integrando dados de um serviço externo e disponibilizando documentação para os endpoints.",
    tecnologias: ["Python", "Flask"],
    codigo: "https://github.com/rafaeuclydes/api-test-defensoria",
  },

  {
    id: 6,
    imagem: bio,
    texto_imagem: "Imagem repositório de análise de dados em R",
    url: "https://github.com/rafaeuclydes/analises_R",
    titulo: "Análises Estatísticas em R",
    descricao:
      "Scripts criados para explorar, tratar e analisar os dados da pesquisa de mestrado, auxiliando na interpretação dos resultados obtidos.",
    tecnologias: ["R"],
    codigo:
      "https://github.com/rafaeuclydes/analises_R/blob/main/analisesdoc_29jun23.R",
  },
];

export const linksHeader = [
  { nome: "Sobre", destino: "#about" },
  { nome: "Projetos", destino: "#project" },
  { nome: "Skills", destino: "#skill" },
  { nome: "Contato", destino: "#contact" },
];
