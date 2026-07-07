/* Página de detalhes - abas, módulos e avaliações */

var MODULOS = [
  { titulo: "Módulo 1: Fundamentos", aulas: 6, descricao: "Princípios de arquitetura, requisitos não-funcionais, escalabilidade vertical e horizontal e trade-offs essenciais." },
  { titulo: "Módulo 2: Monolitos vs Microsserviços", aulas: 8, descricao: "Quando usar cada abordagem, decomposição de domínios, bounded contexts e estratégias de migração." },
  { titulo: "Módulo 3: Padrões de Mensageria", aulas: 7, descricao: "Filas, tópicos, event-driven, idempotência, entrega garantida e padrões saga para transações distribuídas." },
  { titulo: "Módulo 4: Observabilidade & Deploy", aulas: 5, descricao: "Logging, métricas, tracing distribuído, CI/CD e estratégias de deploy sem downtime." }
];

var AVALIACOES = [
  { iniciais: "MS", nome: "Maria S.", estrelas: "★★★★★", texto: "Conteúdo denso e muito bem estruturado. Os módulos de mensageria mudaram a forma como eu penso sistemas." },
  { iniciais: "JP", nome: "João P.", estrelas: "★★★★★", texto: "O professor explica conceitos complexos de forma simples. Recomendo para quem já tem base." },
  { iniciais: "AL", nome: "Ana L.", estrelas: "★★★★☆", texto: "Excelente, só senti falta de mais exercícios práticos no módulo final." }
];

$(function () {

  // abre e fecha o menu no celular
  $("#btn-menu").on("click", function () {
    $("#menu-mobile").toggleClass("aberto");
  });

  // troca de aba
  $(".aba").on("click", function () {
    var alvo = $(this).data("aba");
    $(".aba").removeClass("ativo");
    $(this).addClass("ativo");
    $(".painel-aba").removeClass("ativo");
    $('.painel-aba[data-aba="' + alvo + '"]').addClass("ativo");
  });

  // monta os módulos do curso
  $.each(MODULOS, function (i, m) {
    $("#lista-modulos").append(
      '<div class="modulo">' +
        '<button type="button" class="cabecalho-modulo">' +
          "<strong>" + m.titulo + "</strong>" +
          '<span class="lado-modulo">' +
            '<span class="qtd-aulas">' + m.aulas + " aulas</span>" +
            '<span class="seta">⌄</span>' +
          "</span>" +
        "</button>" +
        '<div class="corpo-modulo"><p>' + m.descricao + "</p></div>" +
      "</div>"
    );
  });

  // abre/fecha o módulo clicado (e fecha os outros)
  $("#lista-modulos").on("click", ".cabecalho-modulo", function () {
    var $corpo = $(this).next(".corpo-modulo");
    var $seta = $(this).find(".seta");
    var vaiAbrir = !$corpo.hasClass("aberto");

    $("#lista-modulos .corpo-modulo").removeClass("aberto");
    $("#lista-modulos .seta").removeClass("aberto");

    if (vaiAbrir) {
      $corpo.addClass("aberto");
      $seta.addClass("aberto");
    }
  });

  // deixa o primeiro módulo aberto
  $("#lista-modulos .cabecalho-modulo").first().trigger("click");

  // monta as avaliações
  $.each(AVALIACOES, function (i, a) {
    $("#lista-avaliacoes").append(
      '<div class="avaliacao">' +
        '<div class="topo">' +
          '<div class="avatar">' + a.iniciais + "</div>" +
          '<span class="nome">' + a.nome + "</span>" +
          '<span class="estrelas">' + a.estrelas + "</span>" +
        "</div>" +
        "<p>" + a.texto + "</p>" +
      "</div>"
    );
  });
});
