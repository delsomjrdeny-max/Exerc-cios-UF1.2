### Missão 4: O Relatório

Entreguem as respostas:

1. `for` ou `while`:
   Na tabuada usaram um `for` e no mealheiro um `while`. Porquê?
   Resposta: [Na tabuada usámos o for porque sabemos quantas voltas são: sempre 10. No mealheiro usámos o while porque não sabemos quantos dias vão ser: repete até chegar ao objetivo..]

2. `do...while`:
   Porque é que o `do...while` é o ciclo certo para perguntar até a resposta ser válida?
   Resposta: [O do...while faz a pergunta primeiro e só depois verifica se a resposta é válida. É isso que precisamos: temos de perguntar uma vez para saber se a resposta serve. Se não servir, pergunta outra vez, e repete até estar certa.]

3. `return`:
   Qual é a diferença entre a `mostrarTabuada`, que mostra, e a `somarTabuada`, que devolve? Quando é que uma função deve devolver em vez de mostrar?
   Resposta: [A mostrarTabuada só mostra os resultados no ecrã. A somarTabuada devolve a soma com return, e podemos guardá-la e usá-la noutro sítio, como numa frase. Uma função deve devolver quando o resultado vai ser usado depois, e mostrar só quando o objetivo é apresentar informação.]

4. Ciclo infinito:
   O que acontecia no `pedirNumeroPositivo` se não tratassem o Cancelar? Porquê?
   Resposta: [Quando se carrega em Cancelar, o prompt devolve null, que o Number converte em 0. Como 0 não é maior do que 0, a resposta continua inválida e a pergunta repete-se para sempre. Por isso devolvemos 0 logo que a resposta seja null, para o ciclo acabar.]

5. Âmbito:
   Na função `diasParaPoupar` há uma variável `total`. Conseguem usá-la fora da função? Porquê?
   Resposta: [Não. A variável total foi criada dentro da função diasParaPoupar, por isso só existe lá dentro. Quando a função acaba, a variável desaparece, e se a usarmos fora aparece um erro (total is not defined).]
