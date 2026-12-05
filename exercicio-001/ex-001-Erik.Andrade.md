### Missão 4: O Relatório

Entreguem as respostas:

1. O papel do JavaScript:
   Que diferença há entre o que o HTML, o CSS e o JavaScript fazem numa página? Deem um exemplo de algo que só o JavaScript consegue fazer.
   Resposta: [O HTML define a estrutura e o conteúdo da página (títulos, parágrafos, botões, imagens). O CSS define o aspeto (cores, tamanhos, posição, tipo de letra). O JavaScript define o comportamento, ou seja, faz a página reagir. Só o JavaScript consegue, por exemplo, fazer cálculos (como somar o preço de um carrinho de compras), reagir ao clique num botão ou validar um formulário antes de o enviar.]

2. `let`, `const` e `var`:
   Quando é que usam `let` e quando usam `const`? Porque é que não usamos `var`?
   Resposta: [Usamos `const` por defeito, para valores que não vão ser reatribuídos (por exemplo, `const iva = 0.16;`). Usamos `let` quando o valor vai mudar ao longo do programa (por exemplo, um contador ou um total que vai sendo somado). Não usamos `var` porque tem um comportamento pouco previsível: tem âmbito de função e não de bloco, permite redeclarar a mesma variável sem avisar e é "elevada" , podendo ser usada antes de ser declarada. Isto causa erros difíceis de encontrar, e `let` e `const` evitam-nos.]

3. Tipos de dados:
   Qual é a diferença entre `3500` e `"3500"`? E entre `undefined` e `null`?
   Resposta: [   `3500` é um número (`number`), com o qual se pode fazer matemática. `"3500"` é texto (`string`) que apenas parece um número: `3500 + 1` dá `3501`, mas `"3500" + 1` dá `"35001"`. Quanto a `undefined` e `null`: `undefined` significa que a variável foi declarada mas ainda não tem valor (é o JavaScript que o atribui automaticamente). `null` significa "sem valor" de propósito: é o programador que o atribui para indicar que está vazio.]

4. A armadilha do `+`:
   Porque é que `"10" + 5` dá `"105"`, mas `"10" * 5` dá `50`? Como se corrige a soma?
   Resposta: [com uma string, o + concatena, por isso "10" + 5 dá "105". O * só trabalha com números, por isso converte "10" e dá 50. Corrige-se com Number("10") + 5, que dá 15.]

5. Ler erros:
   No detetive de erros, qual foi o erro mais difícil de encontrar e porquê?
   Resposta: [ [O erro mais difícel de encontrar foi o da variável PrecoQuilo, porque o nome parecia correto, mas tinha a primeira letra maiúscula, enquanto a variável oroginal estava escrita como precoQuilo. Isso aconteceu porque o  JavaScript diferencia letras maiúsculas e minúsculas (ela é case sensitive). Como os nomes eram diferentes, o programa não conseguiu reconhecer a variável e apresentou um ReferenceError.]
]