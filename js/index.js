/* Página inicial */

$(function () {

  // abre e fecha o menu no celular
  $("#btn-menu").on("click", function () {
    $("#menu-mobile").toggleClass("aberto");
  });

  // categorias
  $.each(CATEGORIAS, function (i, nome) {
    $("#lista-categorias").append('<a href="cursos.html">' + nome + "</a>");
  });

  // cursos em destaque (os 4 primeiros da lista)
  $.each(CURSOS.slice(0, 4), function (i, curso) {
    $("#cursos-destaque").append(criarCardCurso(curso, false));
  });

  // motivos para estudar
  $.each(MOTIVOS, function (i, m) {
    $("#lista-motivos").append(
      '<div class="motivo aparecer">' +
        '<div class="icone">' + m.icone + "</div>" +
        "<h3>" + m.titulo + "</h3>" +
        "<p>" + m.texto + "</p>" +
      "</div>"
    );
  });

  // carrossel do banner (biblioteca Swiper)
  if (window.Swiper) {
    new Swiper(".carrossel", {
      loop: true,
      speed: 650,
      autoplay: { delay: 4500, disableOnInteraction: false },
      pagination: { el: ".carrossel .swiper-pagination", clickable: true },
      grabCursor: true
    });
  }

  // anima os números (0 até o valor final)
  function animarNumero($el) {
    var valorFinal = parseFloat($el.attr("data-valor"));
    var decimais = parseInt($el.attr("data-decimais") || "0", 10);
    var sufixo = $el.attr("data-sufixo") || "";
    var duracao = 1300;
    var inicio = null;

    function passo(agora) {
      if (inicio === null) inicio = agora;
      var progresso = Math.min((agora - inicio) / duracao, 1);
      var suave = 1 - Math.pow(1 - progresso, 3);
      $el.text((valorFinal * suave).toFixed(decimais) + sufixo);
      if (progresso < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  // dispara os números e a animação de aparecer quando o elemento entra na tela
  function aoRolar() {
    var limite = window.innerHeight * 0.92;

    $("[data-valor]").each(function () {
      var $el = $(this);
      if ($el.data("animado")) return;
      if (this.getBoundingClientRect().top < limite) {
        $el.data("animado", true);
        animarNumero($el);
      }
    });

    $(".aparecer:not(.visivel)").each(function () {
      if (this.getBoundingClientRect().top < limite) {
        $(this).addClass("visivel");
      }
    });
  }

  $(window).on("scroll resize", aoRolar);
  aoRolar();
  setTimeout(aoRolar, 120);
});
