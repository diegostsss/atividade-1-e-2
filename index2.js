function calcularPorcentagem() {
    // Obtém os valores dos campos de entrada
    const valor = parseFloat(document.getElementById("valor").value);
    const porcentagem = parseFloat(document.getElementById("porcentagem").value);
 
    // Verifica se os valores são válidos
    if (isNaN(valor) || isNaN(porcentagem)) {
        alert("Por favor, insira valores válidos.");
        return;
    }
 
    // Calcula o valor da porcentagem
    const resultado = (valor * porcentagem) / 100;
 
    // Exibe o resultado no parágrafo com id "resultado"
    document.getElementById("resultado").textContent = `O valor de ${porcentagem}% de ${valor} é ${resultado}.`;}