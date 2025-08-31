function imc(peso, altura){
    return peso / (altura * altura); 
}

const resultadoImc = imc(83, 1.85);
console.log(`O resultado do IMC é: ${resultadoImc.toFixed(2)}`); // Exemplo de uso

function fatorial(numero) {
    if (numero ===0 || numero ===1){
        return 1;
    }else {
        return numero * fatorial(numero -1);
    }   
}
const resultadoFatorial = fatorial(5);
console.log(`O resultado do fatorial é: ${resultadoFatorial}`); // Exemplo

function converterDolarEmReal(valorDolar){
    const cotacaoDolar = 4.80;
    let valorEmReais = cotacaoDolar * valorDolar;
    return valorEmReais.toFixed(2);
}

const valorDolar = 100;
let valorEmReais = converterDolarEmReal(valorDolar);
//let valorEmReais = converterDolarEmReal(100); // Outra forma de chamar a função
console.log(`${valorDolar} doláres equivalem a R$ ${valorEmReais} reais.`); // Exemplo

function calcularAreaPerimetroSalaRetangular(largura, altura){
    let area = altura * largura;
    let perimetro = 2 * (altura + largura);

    console.log(`A área da sala é: ${area} m²`);
    console.log(`O perimetro da sala é: ${perimetro} m`);
}
let largura = 5;
let altura = 8;
calcularAreaPerimetroSalaRetangular(largura, altura); // Exemplo

function calcularAreaPerimetroSalaCircular(raio) {
  let area = Math.PI * raio * raio;
  let perimetro = 2 * Math.PI * raio;
  
  console.log(`Área da sala circular: ${area.toFixed(2)} metros quadrados`);
  console.log(`Perímetro da sala circular: ${perimetro.toFixed(2)} metros`);
}

// Exemplo de uso
let raio = 4; // em metros
calcularAreaPerimetroSalaCircular(raio);
// calcularAreaPerimetroSalaCircular(4); // Outra forma de chamar a função

function tabuadaNumero(numero){
    for (let i = 1; i <= 10; i++){
        let resultado = numero * i;
        console.log(`${numero} x ${i} = ${resultado}`);
    }
}
let numero = 7; // Exemplo
tabuadaNumero(7); // Exemplo