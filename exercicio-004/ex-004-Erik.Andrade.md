# Relatório — Ficha 4



### Missão 4: O Relatório

Entreguem as respostas:

1. Índices:
   Porque é que o último elemento de um array é `ilhas[ilhas.length - 1]` e não `ilhas[ilhas.length]`? O que dá `ilhas[ilhas.length]`?
   Resposta: [Os índices começam no 0 (posições 0 a 3 para 4 itens), por isso o último é `length - 1`. `ilhas[ilhas.length]` dá `undefined` porque essa posição não existe. ]

2. Array ou objeto:
   Na biblioteca, porque é que cada livro é um objeto e o conjunto dos livros é um array? Deem um exemplo vosso de uma coisa que guardariam num objeto e de outra que guardariam num array.
   Resposta: [Array ou objeto | Cada livro é um objeto porque junta várias informações da mesma coisa, e o conjunto é um array porque é uma lista. Exemplo: objeto `{ marca: "Samsung", cor: "preto" }` e array `["Morna", "Coladeira", "Funaná"]`.]

3. `find` e `filter`:
   Qual é a diferença entre o que devolve o `find` e o que devolve o `filter`? O que devolve o `find` quando não encontra nada, e porque é que a `emprestar` tem de verificar isso?
   Resposta: [O `find` devolve só o primeiro item que encontra e o `filter` devolve um array com todos os que servem (ou `[]`). Se o `find` não encontra nada, devolve `undefined`, e a `emprestar` tem de verificar isso para não dar erro ao ler uma propriedade de `undefined`. ]

4. Ciclo ou método:
   Na `mostrarConvidados` usaram um `for` com índice. Porque não um `for...of`? E na `contarDisponiveis`, que outra forma havia de contar, com um método do array?
   Resposta: [Usei `for` com índice porque preciso do número da posição (`i + 1`), que o `for...of` não dá. Na `contarDisponiveis`, dava para usar `livros.filter((livro) => livro.disponivel).length`.]

5. `const`:
   O array `convidados` foi criado com `const`, e mesmo assim o `push` e o `splice` mudaram-no. Porquê? O que acontecia se escrevessem `convidados = [];`?
   Resposta: [ O `const` impede trocar a variável por outro valor, mas permite alterar o que está dentro do array (`push` e `splice`). Fazer `convidados = [];` dá erro porque tenta substituir o array. ]