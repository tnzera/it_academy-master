/* Página de login - alterna entre entrar e cadastrar */

$(function () {

  // abre e fecha o menu no celular
  $("#btn-menu").on("click", function () {
    $("#menu-mobile").toggleClass("aberto");
  });

  // troca entre os modos entrar e cadastrar
  $(".aba-login").on("click", function () {
    var cadastro = $(this).data("modo") === "cadastrar";

    $(".aba-login").removeClass("ativo");
    $(this).addClass("ativo");

    // a classe no form mostra o campo de nome e esconde o "esqueci a senha"
    $("#form-login").toggleClass("modo-cadastro", cadastro);

    $("#subtitulo").text(cadastro
      ? "Crie sua conta e comece a aprender."
      : "Bem-vindo de volta! Acesse sua conta.");
    $("#botao-enviar").text(cadastro ? "Criar conta" : "Entrar");
    $("#mensagem").text("");
  });

  // botão do olhinho: mostra/esconde a senha
  $("#mostrar-senha").on("click", function () {
    var $senha = $("#senha");
    if ($senha.attr("type") === "password") {
      $senha.attr("type", "text");
    } else {
      $senha.attr("type", "password");
    }
  });

  // envio do formulário (só demonstração, não tem servidor)
  $("#form-login").on("submit", function (e) {
    e.preventDefault();
    var cadastro = $(this).hasClass("modo-cadastro");
    $("#mensagem").text("✓ " + (cadastro ? "Conta criada (demonstração)." : "Login realizado (demonstração)."));
  });
});
