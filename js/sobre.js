/* Página sobre - galeria de fotos, perguntas frequentes e lightbox */

var GALERIA = [
  { legenda: "Workshop de React", fundo: "url(assets/hero-classroom.png) center/cover", imagem: "assets/work_react.jpg" },
  { legenda: "Hackathon de IA", fundo: "linear-gradient(135deg,#1e3a8a,#2563EB)", imagem: "assets/hackathon.jpg" },
  { legenda: "Mentoria em grupo", fundo: "linear-gradient(135deg,#0f766e,#0d9488)", imagem: "assets/hero-classroom.png" },
  { legenda: "Demo day", fundo: "linear-gradient(135deg,#5b21b6,#7c3aed)", imagem: "assets/demoday.png" },
  { legenda: "Aula de Data Science", fundo: "linear-gradient(135deg,#0c4a6e,#0369a1)", imagem: "assets/aula.jpg" },
  { legenda: "Formatura 2025", fundo: "linear-gradient(135deg,#7c2d12,#c2410c)", imagem: "assets/formatura.jpg" }
];

var PERGUNTAS = [
  { pergunta: "Como acesso os cursos?", resposta: "Após a matrícula, todo o conteúdo fica disponível na sua área de aluno, acessível 24h por dia em qualquer dispositivo." },
  { pergunta: "Os cursos têm garantia?", resposta: "Sim. Você tem 7 dias de garantia incondicional. Se não gostar, devolvemos 100% do valor." },
  { pergunta: "Os certificados são válidos?", resposta: "Todos os certificados são reconhecidos pelo mercado e podem ser adicionados ao seu LinkedIn e currículo." },
  { pergunta: "Preciso de conhecimento prévio?", resposta: "Depende do curso. Cada página de curso indica o nível (Iniciante, Intermediário ou Avançado) e os pré-requisitos." }
];

$(function () {

  // abre e fecha o menu no celular
  $("#btn-menu").on("click", function () {
    $("#menu-mobile").toggleClass("aberto");
  });

  // monta a galeria de fotos
  $.each(GALERIA, function (i, foto) {
    var img = foto.imagem ? '<img src="' + foto.imagem + '" alt="' + foto.legenda + '" loading="lazy">' : "";
    $("#galeria").append(
      '<button type="button" class="foto" data-indice="' + i + '" style="background:' + foto.fundo + ';" aria-label="' + foto.legenda + '">' +
        img +
        '<span class="sombra-foto"></span>' +
        '<span class="legenda">' + foto.legenda + "</span>" +
        '<span class="icone-ampliar">⤢</span>' +
      "</button>"
    );
  });

  // monta as perguntas frequentes
  $.each(PERGUNTAS, function (i, item) {
    $("#lista-faq").append(
      '<div class="item-faq">' +
        '<button type="button" class="pergunta">' +
          "<strong>" + item.pergunta + "</strong>" +
          '<span class="seta">⌄</span>' +
        "</button>" +
        '<div class="resposta"><p>' + item.resposta + "</p></div>" +
      "</div>"
    );
  });

  // abre/fecha a pergunta clicada (e fecha as outras)
  $("#lista-faq").on("click", ".pergunta", function () {
    var $resposta = $(this).next(".resposta");
    var $seta = $(this).find(".seta");
    var vaiAbrir = !$resposta.hasClass("aberto");

    $("#lista-faq .resposta").removeClass("aberto");
    $("#lista-faq .seta").removeClass("aberto");

    if (vaiAbrir) {
      $resposta.addClass("aberto");
      $seta.addClass("aberto");
    }
  });

  // deixa a primeira pergunta aberta
  $("#lista-faq .pergunta").first().trigger("click");

  // ---------- Lightbox (foto ampliada) ----------

  var indiceAtual = 0;

  function mostrarFoto(indice) {
    // mantém o índice dentro da lista (permite ir da última pra primeira)
    indiceAtual = (indice + GALERIA.length) % GALERIA.length;
    var foto = GALERIA[indiceAtual];
    var img = foto.imagem ? '<img src="' + foto.imagem + '" alt="' + foto.legenda + '">' : "";

    $("#quadro-lightbox").css("background", foto.fundo).html(img);
    $("#legenda-lightbox strong").text(foto.legenda);
    $("#legenda-lightbox span").text((indiceAtual + 1) + " / " + GALERIA.length);
    $("#lightbox").addClass("aberto");
  }

  $("#galeria").on("click", ".foto", function () {
    mostrarFoto($(this).data("indice"));
  });

  $("#foto-anterior").on("click", function () { mostrarFoto(indiceAtual - 1); });
  $("#proxima-foto").on("click", function () { mostrarFoto(indiceAtual + 1); });
  $("#fechar-lightbox").on("click", function () { $("#lightbox").removeClass("aberto"); });

  // clicar no fundo escuro também fecha
  $("#lightbox").on("click", function (e) {
    if (e.target === this) $(this).removeClass("aberto");
  });
});
