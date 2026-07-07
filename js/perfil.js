/* Página de perfil - números e cursos em andamento */

var ESTATISTICAS = [
  { valor: "3", legenda: "Cursos em andamento" },
  { valor: "1", legenda: "Concluídos" },
  { valor: "47h", legenda: "Tempo de estudo" },
  { valor: "12", legenda: "Certificados" }
];

var MEUS_CURSOS = [
  { titulo: "Bootcamp Full-Stack Moderno", instrutor: "Carlos Almeida", progresso: "68%", cor: "#1e3a8a", imagem: "assets/cursos/fullstack.jpg" },
  { titulo: "Data Science de A a Z", instrutor: "Mariana Costa", progresso: "35%", cor: "#5b21b6", imagem: "assets/cursos/data-science.jpg" },
  { titulo: "Fundamentos de UI/UX", instrutor: "Pedro Silva", progresso: "90%", cor: "#0f766e", imagem: "assets/cursos/ui-ux.jpg" }
];

$(function () {

  // abre e fecha o menu no celular
  $("#btn-menu").on("click", function () {
    $("#menu-mobile").toggleClass("aberto");
  });

  // cards com os números do aluno
  $.each(ESTATISTICAS, function (i, item) {
    $("#estatisticas").append(
      '<div class="card-numero">' +
        '<div class="valor">' + item.valor + "</div>" +
        '<div class="legenda">' + item.legenda + "</div>" +
      "</div>"
    );
  });

  // lista de cursos com a barra de progresso
  $.each(MEUS_CURSOS, function (i, curso) {
    var img = curso.imagem ? '<img src="' + curso.imagem + '" alt="' + curso.titulo + '" loading="lazy">' : "";
    $("#meus-cursos").append(
      '<div class="curso-andamento">' +
        '<div class="miniatura" style="background:' + curso.cor + ';">' + img + '</div>' +
        '<div class="dados">' +
          "<h3>" + curso.titulo + "</h3>" +
          '<p class="instrutor">' + curso.instrutor + "</p>" +
          '<div class="barra-progresso"><div class="progresso" style="width:' + curso.progresso + ';"></div></div>' +
        "</div>" +
        '<div class="lado-direito">' +
          '<div class="porcentagem">' + curso.progresso + "</div>" +
          '<a href="detalhes.html" class="continuar">Continuar →</a>' +
        "</div>" +
      "</div>"
    );
  });
});