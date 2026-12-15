# Relatório — Ficha 7



### Missão 5: O Relatório

Entreguem as respostas:

1. O envio sem JavaScript:
   O que aconteceu no passo 2 da Missão 1, à página, ao endereço e ao que tinham escrito? O que mudou no passo 5, e porquê?
   Resposta: [No passo 2, quando clicámos em Inscrever, a página foi recarregada, o endereço mudou (ficou com os dados do formulário a seguir a um ?) e o que tínhamos escrito desapareceu dos campos. No passo 5, usámos o preventDefault(), que impede o comportamento normal do formulário. Assim a página deixou de recarregar, o endereço ficou igual e os dados permaneceram nos campos.]

2. O `value`:
   O que deu `document.querySelector("#idade").value + 1` na Missão 1? Porquê? E como é que se faz a conta certa?
   Resposta: [A expressão document.querySelector("#idade").value + 1 devolveu 151, porque o .value devolve uma string (texto) e o operador + juntou o texto com o número 1, em vez de somar. Para fazer a conta certa, usamos o Number() para converter o valor em número.

Exemplo: Number(document.querySelector("#idade").value) + 1, que devolve 16 quando a idade é 15.]

3. Uma função por regra:
   As regras devolvem a mensagem de erro, em vez de a escreverem logo na página. Deem duas vantagens desta forma de trabalhar.
   Resposta: [Duas vantagens são:

Podemos reutilizar as funções em várias partes do programa, sem repetir código. Por exemplo, o validarIdade é usado no validarCampo, no validarPercurso e no atualizarPreco.

É mais fácil testar e corrigir, porque cada função tem uma só tarefa. Por exemplo, validarEmail("ana@") testa-se na Console, sem preencher o formulário.]

4. A acessibilidade:
   O que acontece, para quem usa um leitor de ecrã, graças ao `aria-describedby`, ao `aria-invalid` e ao `focus()` no primeiro campo errado?
   Resposta: [O aria-describedby liga o campo à respetiva mensagem de erro, por isso o leitor de ecrã lê o erro quando chega ao campo. O aria-invalid informa que o valor do campo está inválido. O focus() coloca o cursor no primeiro campo com erro, e ajuda a pessoa a encontrar logo o que tem de corrigir.]

5. O `blur` e o `input`:
   Porque é que, num campo sem erro, não validamos a cada letra (evento `input`)? O que ia ver quem começasse a escrever o e-mail?
   Resposta: [Num campo sem erro não validamos a cada letra, porque isso mostraria mensagens de erro enquanto a pessoa ainda está a escrever. Por exemplo, ao começar a escrever o e-mail, apareceria logo a mensagem a dizer que o e-mail é inválido, antes de ele estar completo. Por isso usamos o blur para validar quando a pessoa sai do campo, e o input só para validar outra vez quando o campo já tem erro, para o erro desaparecer assim que o valor ficar certo.]