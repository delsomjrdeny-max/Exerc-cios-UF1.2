### Missão 4: O Relatório

Entreguem as respostas:

1. O resto da divisão:
   O que dá `17 % 3` e porquê? Como se usa o `%` para saber se um número é par?
   Resposta: [17 % 3 dá 2. O operador % devolve o resto da divisão inteira: 3 cabe 5 vezes em 17 (5 × 3 = 15) e sobram 17 − 15 = 2.

Para saber se um número é par, calcula-se o resto da divisão por 2. Se numero % 2 === 0, não sobra nada e o número é par; se der 1, é ímpar. Por exemplo, 20 % 2 dá 0 (par) e 7 % 2 dá 1 (ímpar).]

2. Igualdade:
   Porque é que `"5" == 5` dá `true` e `"5" === 5` dá `false`? Qual dos dois usamos e porquê?
   Resposta: ["5" == 5 dá true porque o == faz coerção de tipos: converte o texto "5" em número antes de comparar, e 5 é igual a 5. Já "5" === 5 dá false porque o === compara o valor e o tipo, e um string não é o mesmo tipo que um number.]

3. E e OU:
   Na hiace, porque é que a regra da metade do preço usa `||` e não `&&`?
   Resposta: [A regra "menos de 12 anos ou 65 ou mais" descreve dois grupos diferentes, e basta o passageiro pertencer a um deles para ter metade do preço. Com || basta uma condição ser verdadeira.

Com && seria preciso idade < 12 && idade >= 65 ao mesmo tempo, o que é impossível: ninguém tem menos de 12 e mais de 65 anos. A condição seria sempre false e ninguém teria desconto]

4. `if` ou `switch`:
   Porque é que o destino da hiace fica melhor num `switch`, e a classificação da pauta num `if` com `else if`?
   Resposta: [O destino fica melhor num switch porque estamos a comparar uma única variável com valores exatos e fixos (1, 2, 3, 4). Cada case é uma opção, o break separa-as e o default apanha o código inválido. O código fica mais limpo e fácil de ler.

A classificação da pauta precisa de if com else if porque se baseia em intervalos ("de 10 a menos de 14", "de 14 a menos de 16"...), e o switch só compara igualdades exatas, não intervalos. ]

5. Validar:
   O que acontecia na pauta se não validassem a nota e o utilizador escrevesse `dezassete`?
   Resposta: [Se o utilizador escrevesse dezassete, o Number("dezassete") daria NaN (Not a Number). Sem validação, o programa continuava a trabalhar com NaN]

---
