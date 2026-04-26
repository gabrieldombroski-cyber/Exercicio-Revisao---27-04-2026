function calcularIMC() {
    var nome = document.getElementById("nome-usuario").value;
    var peso = parseFloat(document.getElementById("peso-usuario").value);
    var altura = parseFloat(document.getElementById("altura-usuario").value) / 100;
    var valorIMC = peso / (altura * altura);
    var classificacaoIMC = "";

    if (valorIMC < 16) {
        classificacaoIMC = "Baixo Peso Muito Grave";
    } else if (valorIMC < 17) {
        classificacaoIMC = "Baixo Peso Grave";
    } else if (valorIMC < 18.5) {
        classificacaoIMC = "Baixo Peso";
    } else if (valorIMC < 25) {
        classificacaoIMC = "Peso Normal";
    } else if (valorIMC < 30) {
        classificacaoIMC = "Sobrepeso";
    } else if (valorIMC < 35) {
        classificacaoIMC = "Obesidade Grau I";
    } else if (valorIMC < 40) {
        classificacaoIMC = "Obesidade Grau II";
    } else {
        classificacaoIMC = "Obesidade Grau III";
    }

    alert(`${nome}, seu IMC é ${valorIMC.toFixed(2)} e sua classificação é: ${classificacaoIMC}.`);
}