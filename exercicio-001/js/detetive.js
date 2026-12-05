// ==========================================================================
// O Detetive de Erros: a Mercearia da Tia Lena
// Este ficheiro tem 6 erros. Corrijam um de cada vez e, ao lado de cada
// correção, escrevam um comentário com a mensagem que a Console mostrava.
// ==========================================================================

const nomeLoja = "Mercearia da Tia Lena"; // Erro 1:  Unexpected identifier 'Produto' (o nome da variável tinha um espaço)
let nomeProduto = "Arroz";
let precoQuilo = 150; // Erro 2:  (o nome começava com um dígito: 2quilos)
let doisQuilos = precoQuilo * 2;

console.log(`${nomeLoja}: ${nomeProduto} a ${precoQuilo} escudos o quilo.`);

let stock = 40;// Erro 3: (faltava o operador entre stock e 5)
stock = stock - 5;

console.log(`Ficaram ${stock} sacos de arroz.`);

let quantidade = 3; // Erro 4:  estava a somar (150 + 3 = 153) em vez de multiplicar
let total = precoQuilo * quantidade;

console.log(`3 quilos custam ${total} escudos.`); // Erro 5: "false" entre aspas é uma string, não um boolean

let emPromocao = false;
console.log(typeof emPromocao);




