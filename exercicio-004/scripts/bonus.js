// ==========================================================================
// Desafio Bónus: A Eleição do Delegado de Turma
// ==========================================================================

// Um voto por formando (não mudem estes dados)
const votos = [
  "Keila",
  "Edson",
  "Keila",
  "Djon",
  "Edson",
  "Keila",
  "Mariana",
  "Djon",
  "Keila",
  "Edson",
];

// Escrevam o vosso código por baixo desta linha


// Biblioteca da escola

// Este array já vem no ficheiro de partida (não mexer).
// Se os vossos livros forem diferentes destes, usem os vossos.
const livros = [
  { titulo: "O Mar de Santo Antão", autor: "Lúcia Fortes", ano: 1998, paginas: 200, disponivel: true },
  { titulo: "Contos da Ribeira Grande", autor: "Lúcia Fortes", ano: 2005, paginas: 180, disponivel: false },
  { titulo: "A Morna do Pescador", autor: "Manuel Semedo", ano: 1987, paginas: 220, disponivel: true },
  { titulo: "Chuva no Fogo", autor: "Inês Varela", ano: 2012, paginas: 250, disponivel: true },
  { titulo: "O Último Barco para o Maio", autor: "Manuel Semedo", ano: 1979, paginas: 150, disponivel: false },
  { titulo: "Histórias da Praia", autor: "Inês Varela", ano: 2020, paginas: 200, disponivel: true },
];

// Mostra uma linha por livro
function mostrarLivros() {
  for (const livro of livros) {
    let estado = "emprestado";
    if (livro.disponivel) {
      estado = "disponível";
    }
    console.log(`${livro.titulo}, de ${livro.autor} (${livro.ano}): ${estado}`);
  }
}

// Conta quantos livros estão na biblioteca
function contarDisponiveis() {
  let total = 0;
  for (const livro of livros) {
    if (livro.disponivel) {
      total++;
    }
  }
  return total;
}

// Soma as páginas de todos os livros
function totalPaginas() {
  let soma = 0;
  for (const livro of livros) {
    soma += livro.paginas;
  }
  return soma;
}

// Devolve o livro com esse título (ou undefined)
function procurarLivro(titulo) {
  return livros.find((livro) => livro.titulo === titulo);
}

function emprestar(titulo) {
  const livro = procurarLivro(titulo);

  if (livro === undefined) {
    console.log(`O livro "${titulo}" não existe.`);
  } else if (livro.disponivel === false) {
    console.log(`"${titulo}" já está emprestado.`);
  } else {
    livro.disponivel = false;
    console.log(`Emprestaram "${titulo}".`);
  }
}

function devolver(titulo) {
  const livro = procurarLivro(titulo);

  if (livro === undefined) {
    console.log(`O livro "${titulo}" não existe.`);
  } else if (livro.disponivel === true) {
    console.log(`"${titulo}" já estava na biblioteca.`);
  } else {
    livro.disponivel = true;
    console.log(`Devolveram "${titulo}".`);
  }
}

// Devolve os livros de um autor
function livrosDe(autor) {
  return livros.filter((livro) => livro.autor === autor);
}

// Testes
mostrarLivros();
console.log(`Disponíveis: ${contarDisponiveis()} de ${livros.length}`);
console.log(`Total de páginas: ${totalPaginas()}`);

emprestar("Chuva no Fogo");
emprestar("Chuva no Fogo");
emprestar("O Diário de Pedra");
devolver("Contos da Ribeira Grande");
devolver("A Morna do Pescador");
console.log(`Disponíveis: ${contarDisponiveis()} de ${livros.length}`);

// Livros de um autor (só os títulos)
const titulos = livrosDe("Manuel Semedo").map((livro) => livro.titulo);
console.log(`De Manuel Semedo: ${titulos.join(", ")}`);

// Livros de antes de 2000
const antigos = livros.filter((livro) => livro.ano < 2000);
console.log(`Livros de antes de 2000: ${antigos.length}`);