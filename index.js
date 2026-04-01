function converterDolarParaReal() {
    let valorDolar = document.getElementById("dolar").value;
    let cotacao = 5.70; // exemplo de cotação
    let valorReal = valorDolar * cotacao;

    let mensagem = document.createElement("p");
    mensagem.textContent = "Valor em reais: R$ " + valorReal.toFixed(2);

    document.getElementById("resultado").appendChild(mensagem);
}