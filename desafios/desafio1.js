// 1--Criar uma função que exibe "Olá, mundo!" no console.
// 2--Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.
// 3--Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.
// 4--Criar uma função que recebe três números como parâmetros e retorna a média deles.
// 5--Criar uma função que recebe dois números como parâmetros e retorna o maior deles.
// 6--Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo

function olaMundo(){
    console.log("Olá, mundo!");
}
olaMundo();

function ola(nome){
    console.log(`Olá, ${nome}!`);
}
ola('Guilherme')


function dobroNumero(numero){
    return numero * 2;
}
let resultadoDobro = dobroNumero(10);
console.log(resultadoDobro); // Exemplo de uso



function mediaNumero(num1, num2, num3){
    return (num1 + num2 + num3) / 3;
}
let resultadoMedia = mediaNumero(10, 20, 40);
console.log(`O resultado da média é: ${resultadoMedia}`); // Exemplo de uso


function maiorNumero(numA, numB){
    if (numA > numB){
        return numA;
    } else if (numB > numA) {
        return numB
    } else {
        return "Os números são iguais";
    }
}
let resultadoMaior = maiorNumero(20,20);
console.log(`O maior número é: ${resultadoMaior}`); // Exemplo de uso


function multiplicacaoPorEleMesmo(numero){
    return numero * numero;
}
let resultadoMultiplicacao = multiplicacaoPorEleMesmo(7);
console.log(`O resultado da multiplicação por ele mesmo é: ${resultadoMultiplicacao}`); // Exemplo de uso