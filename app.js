//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'jogo do numero secreto'

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'Descubra o número secreto entre 1 e 10';
let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
//gerarNumeroAleatorio(); 
let tentativas = 1;


function exibirTextoNaTela(tag, texto) { // Função que recebe uma tag e um texto como parâmetro
    // e exibe o texto dentro da tag especificada
    let campo = document.querySelector(tag);
    campo.innerHTML = texto
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirPrimeiroTextoNaTela() { // Função que exibe o texto inicial na tela

    exibirTextoNaTela('h1', 'Jogo do numero secreto');
    exibirTextoNaTela('p', 'Descubra o número secreto entre 1 e 10');
}

exibirPrimeiroTextoNaTela();

function verificarChute() { // Função que verifica p chute do usuário
    let chute = document.querySelector('input').value; // Pega o valor do input
    //console.log(chute == numeroSecreto); vai retorna true ou false
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Parabéns, você acertou o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');

    } else if (chute < numeroSecreto) {
        exibirTextoNaTela('h1', 'Errou!');
        exibirTextoNaTela('p', 'O número secreto é maior que ' + chute);
        tentativas++;
        limparCampo()
    } else {
        exibirTextoNaTela('h1', 'Errou!');
        exibirTextoNaTela('p', 'O número secreto é menor que ' + chute);
        tentativas++;
        limparCampo()
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    if (quantidadeDeElementosNaLista == numeroLimite) { // se já tiver 4 números sorteados, limpa a lista
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }

}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirPrimeiroTextoNaTela();
    document.getElementById('reiniciar').setAttribute('disabled', true);

}
const dataIni = dataGregorianaParaJuliana(dataIni);
