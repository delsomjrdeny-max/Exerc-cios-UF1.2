const livros = [
  { titulo: "O Mar de Santo Antão", autor: "Lúcia Fortes", ano: 1998, paginas: 200, disponivel: true },
  { titulo: "Contos da Ribeira Grande", autor: "Lúcia Fortes", ano: 2005, paginas: 200, disponivel: false },
  { titulo: "A Morna do Pescador", autor: "Manuel Semedo", ano: 1987, paginas: 200, disponivel: true },
  { titulo: "Chuva no Fogo", autor: "Inês Varela", ano: 2012, paginas: 200, disponivel: true },
  { titulo: "O Último Barco para o Maio", autor: "Manuel Semedo", ano: 1979, paginas: 200, disponivel: false },
  { titulo: "Histórias da Praia", autor: "Inês Varela", ano: 2020, paginas: 200, disponivel: true }
];




function mostrarLivros() {
  for (const livro of livros) {
    const estado = livro.disponivel ? "disponível" : "emprestado";
    console.log(`${livro.titulo}, de ${livro.autor} (${livro.ano}): ${estado}`);
  }
}

function contarDisponiveis() {
  return livros.filter((livro) => livro.disponivel).length;
}

function totalPaginas() {
  let soma = 0;
  for (const livro of livros) {
    soma += livro.paginas;
  }
  return soma;
}

function procurarLivro(titulo) {
  return livros.find((livro) => livro.titulo === titulo);
}

function emprestar(titulo) {
  const livro = procurarLivro(titulo);

  if (livro === undefined) {
    console.log(`O livro "${titulo}" não existe.`);
    return;
  }

  if (!livro.disponivel) {
    console.log(`"${titulo}" já está emprestado.`);
    return;
  }

  livro.disponivel = false;
  console.log(`Emprestaram "${titulo}".`);
}

function devolver(titulo) {
  const livro = procurarLivro(titulo);

  if (livro === undefined) {
    console.log(`O livro "${titulo}" não existe.`);
    return;
  }

  if (livro.disponivel) {
    console.log(`"${titulo}" já estava na biblioteca.`);
    return;
  }

  livro.disponivel = true;
  console.log(`Devolveram "${titulo}".`);
}

function livrosDe(autor) {
  return livros.filter((livro) => livro.autor === autor);
}

// Testes da Missão 3
mostrarLivros();
console.log(`Disponíveis: ${contarDisponiveis()} de ${livros.length}`);
console.log(`Total de páginas: ${totalPaginas()}`);

emprestar("Chuva no Fogo");
emprestar("Chuva no Fogo");
emprestar("O Diário de Pedra");
devolver("Contos da Ribeira Grande");
devolver("A Morna do Pescador");
console.log(`Disponíveis: ${contarDisponiveis()} de ${livros.length}`);

// Passos 6 e 7
const titulosSemedo = livrosDe("Manuel Semedo").map((livro) => livro.titulo).join(", ");
console.log(`De Manuel Semedo: ${titulosSemedo}`);

const antigos = livros.filter((livro) => livro.ano < 2000).length;
console.log(`Livros de antes de 2000: ${antigos}`);