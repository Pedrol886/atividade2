function calcularIMC() {
    const nome = document.getElementById('nome').value;
    const peso = parseFloat(document.getElementById('peso').value);
    const sexo = document.getElementById('sexo').value;
    const altura = parseFloat(document.getElementById('altura').value);
    const resultado = document.getElementById('resultado');

    if (!nome || isNaN(peso) || isNaN(altura) || sexo === 'null') {
        resultado.textContent = 'Por favor, preencha todos os campos corretamente.';
        return;
    }

    const imc = peso / (altura * altura);
    let classificacao = '';

    if (sexo === 'masculino') {
        if (imc < 20.7) {
            classificacao = 'Abaixo do peso';
        } else if (imc < 26.4) {
            classificacao = 'Peso ideal';
        } else if (imc < 27.8) {
            classificacao = 'Pouco acima do peso';
        } else if (imc < 31.1) {
            classificacao = 'Acima do peso';
        } else {
            classificacao = 'Obeso';
        }
    } else if (sexo === 'feminino') {
        if (imc < 19.1) {
            classificacao = 'Abaixo do peso';
        } else if (imc < 25.8) {
            classificacao = 'Peso ideal';
        } else if (imc < 27.3) {
            classificacao = 'Pouco acima do peso';
        } else if (imc < 32.3) {
            classificacao = 'Acima do peso';
        } else {
            classificacao = 'Obesa';
        }
    }

    resultado.textContent = `${nome}, seu IMC é ${imc.toFixed(2)} e você está classificado como: ${classificacao}.`;
}