/* Página de checkout - forma de pagamento e cupom de desconto */

$(function () {

  // abre e fecha o menu no celular
  $("#btn-menu").on("click", function () {
    $("#menu-mobile").toggleClass("aberto");
  });

  // troca a forma de pagamento (cartão, pix ou boleto)
  $(".forma").on("click", function () {
    var escolhida = $(this).data("forma");
    $(".forma").removeClass("ativo");
    $(this).addClass("ativo");
    $(".painel-pagamento").removeClass("ativo");
    $('.painel-pagamento[data-forma="' + escolhida + '"]').addClass("ativo");
  });

  // cupom de desconto (ALUNO10 = 10%)
  var temDesconto = false;

  function atualizarTotais() {
    var desconto = temDesconto ? "29,90" : "0,00";
    var total = temDesconto ? "269,10" : "299,00";
    $("#desconto").text(desconto);
    $("#total").text(total);
    $("#botao-pagar").text("Pagar R$ " + total);
  }

  $("#aplicar-cupom").on("click", function () {
    var codigo = $("#campo-cupom").val().trim().toUpperCase();
    temDesconto = codigo === "ALUNO10";

    if (temDesconto) {
      $("#msg-cupom").text("Cupom ALUNO10 aplicado: 10% de desconto!")
        .removeClass("invalido").addClass("sucesso");
    } else {
      $("#msg-cupom").text("Cupom inválido. Tente ALUNO10.")
        .removeClass("sucesso").addClass("invalido");
    }
    atualizarTotais();
  });

  // botão de pagar (só demonstração)
  $("#botao-pagar").on("click", function () {
    $(this).text("✓ Pagamento confirmado!");
  });
});
