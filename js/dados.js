/* Dados dos cursos, usados na home e no catálogo */

var CATEGORIAS = ["Todos", "Web Dev", "Data Science", "UX/UI", "DevOps", "Mobile"];

var CURSOS = [
  {
    titulo: "Bootcamp Full-Stack Moderno",
    categoria: "Web Dev",
    instrutor: "Carlos Almeida",
    nivel: "Intermediário",
    nota: 4.9,
    avaliacoes: "1.2k",
    preco: "299",
    tag: "REACT · NODE · DB",
    cor: "#1e3a8a",
    imagem: "assets/cursos/fullstack.jpg"
  },
  {
    titulo: "Data Science de A a Z",
    categoria: "Data Science",
    instrutor: "Mariana Costa",
    nivel: "Iniciante",
    nota: 4.8,
    avaliacoes: "850",
    preco: "199",
    tag: "PYTHON · ML",
    cor: "#5b21b6",
    imagem: "assets/cursos/data-science.jpg"
  },
  {
    titulo: "Fundamentos de UI/UX",
    categoria: "UX/UI",
    instrutor: "Pedro Silva",
    nivel: "Iniciante",
    nota: 4.7,
    avaliacoes: "420",
    preco: "149",
    tag: "FIGMA · DESIGN",
    cor: "#0f766e",
    imagem: "assets/cursos/ui-ux.jpg"
  },
  {
    titulo: "Arquitetura de Sistemas Escaláveis",
    categoria: "DevOps",
    instrutor: "Carlos Mendes",
    nivel: "Avançado",
    nota: 4.8,
    avaliacoes: "124",
    preco: "299",
    tag: "MICROSERVICES · CLOUD",
    cor: "#0c4a6e",
    imagem: "assets/cursos/arquitetura-sistemas.jpg"
  },
  {
    titulo: "Apps Mobile com React Native",
    categoria: "Mobile",
    instrutor: "Júlia Ramos",
    nivel: "Intermediário",
    nota: 4.6,
    avaliacoes: "310",
    preco: "229",
    tag: "REACT NATIVE · EXPO",
    cor: "#7c2d12",
    imagem: "assets/cursos/mobile-react-native.jpg"
  },
  {
    titulo: "DevOps & Cloud na AWS",
    categoria: "DevOps",
    instrutor: "Rafael Lima",
    nivel: "Avançado",
    nota: 4.9,
    avaliacoes: "560",
    preco: "279",
    tag: "DOCKER · K8S · AWS",
    cor: "#1e293b",
    imagem: "assets/cursos/devops-aws.jpg"
  },
  {
    titulo: "Python para Análise de Dados",
    categoria: "Data Science",
    instrutor: "Beatriz Nunes",
    nivel: "Iniciante",
    nota: 4.7,
    avaliacoes: "980",
    preco: "159",
    tag: "PYTHON · NUMPY",
    cor: "#4338ca",
    imagem: "assets/cursos/python-dados.jpg"
  },
  {
    titulo: "Front-End Avançado com TypeScript",
    categoria: "Web Dev",
    instrutor: "Lucas Pereira",
    nivel: "Avançado",
    nota: 4.8,
    avaliacoes: "640",
    preco: "249",
    tag: "TYPESCRIPT · NEXT",
    cor: "#155e75",
    imagem: "assets/cursos/frontend-typescript.jpg"
  }
];

var MOTIVOS = [
  {
    icone: "◆",
    titulo: "Projetos reais",
    texto: "Construa um portfólio profissional enquanto aprende, com projetos do mundo real."
  },
  {
    icone: "✦",
    titulo: "Certificado válido",
    texto: "Receba certificados reconhecidos pelo mercado ao concluir cada trilha."
  },
  {
    icone: "∞",
    titulo: "Acesso vitalício",
    texto: "Estude no seu ritmo com acesso para sempre e atualizações gratuitas."
  }
];

/* Monta o HTML de um card de curso.
   Se "completo" for true, mostra também o nível e a categoria (catálogo).
   Se o curso tiver "imagem", ela é exibida como fundo da capa;
   caso contrário, a cor sólida (curso.cor) é usada como fallback. */
function criarCardCurso(curso, completo) {
  var html = '<a href="detalhes.html" class="card-curso">';

  html += '<div class="capa' + (completo ? " com-nivel" : "") + '" style="background:' + curso.cor + ';">';
  if (curso.imagem) {
    html += '<img src="' + curso.imagem + '" alt="' + curso.titulo + '" class="capa-imagem" loading="lazy">';
  }
  html += '<span class="tag">' + curso.tag + "</span>";
  if (completo) {
    html += '<span class="nivel">' + curso.nivel + "</span>";
  }
  html += "</div>";

  html += '<div class="info">';
  if (completo) {
    html += '<span class="categoria">' + curso.categoria + "</span>";
  }
  html += "<h3>" + curso.titulo + "</h3>";
  html += '<p class="instrutor">Instrutor(a): ' + curso.instrutor + "</p>";
  html += '<div class="rodape-card">';
  html += '<span class="nota"><span class="estrela">★</span>' + curso.nota +
          ' <span class="qtd">(' + curso.avaliacoes + ")</span></span>";
  html += '<span class="preco">R$ ' + curso.preco + "</span>";
  html += "</div></div></a>";

  return html;
}