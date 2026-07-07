/* Página de cursos - filtro por categoria e busca */

$(function () {

  var categoriaAtiva = "Todos";
  var textoBusca = "";

  // abre e fecha o menu no celular
  $("#btn-menu").on("click", function () {
    $("#menu-mobile").toggleClass("aberto");
  });

  // monta os botões de filtro
  $.each(CATEGORIAS, function (i, nome) {
    var classe = nome === categoriaAtiva ? "filtro ativo" : "filtro";
    $("#lista-filtros").append(
      '<button type="button" class="' + classe + '" data-categoria="' + nome + '">' + nome + "</button>"
    );
  });

  // filtra os cursos e mostra na tela
  function mostrarCursos() {
    var busca = textoBusca.trim().toLowerCase();

    var filtrados = $.grep(CURSOS, function (c) {
      var mesmaCategoria = categoriaAtiva === "Todos" || c.categoria === categoriaAtiva;
      var texto = (c.titulo + " " + c.instrutor + " " + c.categoria + " " + c.tag).toLowerCase();
      var contemBusca = !busca || texto.indexOf(busca) !== -1;
      return mesmaCategoria && contemBusca;
    });

    $("#lista-cursos").empty();
    $.each(filtrados, function (i, curso) {
      $("#lista-cursos").append(criarCardCurso(curso, true));
    });

    $("#contagem").text(filtrados.length + " curso(s) encontrado(s)");
    $("#sem-resultados").toggle(filtrados.length === 0);
  }

  // clique nos filtros
  $("#lista-filtros").on("click", ".filtro", function () {
    categoriaAtiva = $(this).data("categoria");
    $(".filtro").removeClass("ativo");
    $(this).addClass("ativo");
    mostrarCursos();
  });

  // busca conforme digita
  $("#campo-busca").on("input", function () {
    textoBusca = $(this).val();
    mostrarCursos();
  });

  mostrarCursos();
});
