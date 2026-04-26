function alterarTituloPagina() {
    var novoTitulo = document.getElementById("novo-titulo").value;
    if (novoTitulo != "") {
        document.getElementById("titulo-pagina").textContent = novoTitulo;
    } else {
        alert("[AVISO!] Por favor, insira um título válido.");
    }
}