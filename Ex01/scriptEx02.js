var string = "Cyberpunk";
var number = 2077;
var boolean = false;
var float = parseFloat("3.14");
var texto = "";

window.addEventListener("load", function() {
    exibirConteudoTipoVariavel(string);
    exibirConteudoTipoVariavel(number);
    exibirConteudoTipoVariavel(boolean);
    exibirConteudoTipoVariavel(float);

    alert(texto);
});

function exibirConteudoTipoVariavel(variavel) {
    console.log(`A variável "${variavel}" é do tipo: ${typeof variavel}`);
    texto  += ` A variável "${variavel}" é do tipo: ${typeof variavel} \n`;
}