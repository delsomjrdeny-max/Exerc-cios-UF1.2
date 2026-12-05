// ==========================================================================
// A Pauta da Turma
// ==========================================================================

const nome = prompt("Nome do formando:");
const nota = Number(prompt("Nota final (0 a 20):"));

if (isNaN(nota) || nota < 0 || nota > 20) {
  console.log("A nota tem de ser um número de 0 a 20.");
} else {
  let classificacao;

  if (nota < 10) {
    classificacao = "Não aprovado";
  } else if (nota < 14) {
    classificacao = "Suficiente";
  } else if (nota < 16) {
    classificacao = "Bom";
  } else if (nota < 18) {
    classificacao = "Muito bom";
  } else {
    classificacao = "Excelente";
  }

  console.log("Nome: " + nome);
  console.log("Nota: " + nota);
  console.log("Classificação: " + classificacao);
  console.log("Aprovado: " + (nota >= 10));
  console.log("Faltam para os 20: " + (20 - nota));
  console.log("É par: " + (nota % 2 === 0));
}