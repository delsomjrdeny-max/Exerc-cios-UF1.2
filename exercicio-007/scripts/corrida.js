// ==========================================================================
// Ficha 7: As Inscrições na Corrida da Baía (versão com mais espaçamento)
// ==========================================================================


const IDADE_MINIMA = 10;
const IDADE_MAXIMA = 80;
const IDADE_MINIMA_10KM = 16; // o percurso de 10 km é só a partir desta idade
const IDADE_MEIO_PRECO = 18; // abaixo desta idade, paga-se metade


// O preço de cada percurso, em escudos (a chave é o value da <option>)
const PRECOS = {
  "5 km": 300,
  "10 km": 500,
};


const inscritos = []; 
let proximoDorsal = 101; // o número do dorsal da próxima inscrição


// Escrevam o vosso código por baixo desta linha


// ==========================================================================
//  os elementos da página
// ==========================================================================

const formulario = document.querySelector("#inscricao");

const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoIdade = document.querySelector("#idade");
const campoPercurso = document.querySelector("#percurso");
const campoTelefone = document.querySelector("#telefone");
const campoRegulamento = document.querySelector("#regulamento");

const elementoPreco = document.querySelector("#preco");
const elementoMensagem = document.querySelector("#mensagem");
const listaInscritos = document.querySelector("#lista-inscritos");
const semInscritos = document.querySelector("#sem-inscritos");


const camposValidados = [
  campoNome,
  campoEmail,
  campoIdade,
  campoPercurso,
  campoTelefone,
  campoRegulamento,
];



// ==========================================================================
// Cada função devolve a mensagem de erro, ou "" se estiver tudo certo.
// ==========================================================================

function validarNome(valor) {

  if (valor.trim().length < 3) {
    return "Escrevam o nome (pelo menos 3 letras).";
  }

  return "";
}


function validarEmail(valor) {

  if (valor === "") {
    return "Escrevam o e-mail.";
  }


  const posicao = valor.indexOf("@");

  const temEspaco = valor.indexOf(" ") !== -1;
  const semArroba = posicao === -1;
  const arrobaNoInicio = posicao === 0;
  const arrobaNoFim = posicao === valor.length - 1;


  if (temEspaco || semArroba || arrobaNoInicio || arrobaNoFim) {
    return "Escrevam um e-mail como ana@exemplo.cv.";
  }

  return "";
}


function validarIdade(valor) {

  const numero = Number(valor);


  const vazia = valor.trim() === "";
  const naoInteiro = !Number.isInteger(numero);
  const foraDoIntervalo = numero < IDADE_MINIMA || numero > IDADE_MAXIMA;


  if (vazia || naoInteiro || foraDoIntervalo) {
    return "A idade tem de ser um número inteiro de 10 a 80.";
  }

  return "";
}


function validarPercurso(percurso, idade) {

  if (percurso === "") {
    return "Escolham o percurso.";
  }


  // Só comparamos a idade se ela própria estiver certa
  const idadeCerta = validarIdade(idade) === "";


  if (percurso === "10 km" && idadeCerta && Number(idade) < IDADE_MINIMA_10KM) {
    return "O percurso de 10 km é só a partir dos 16 anos.";
  }

  return "";
}


function validarTelefone(valor) {

  if (valor.length !== 7) {
    return "O telefone tem de ter 7 algarismos.";
  }


  for (const caracter of valor) {

    if (caracter < "0" || caracter > "9") {
      return "O telefone só pode ter algarismos.";
    }

  }

  return "";
}


function validarRegulamento(marcado) {

  if (marcado === false) {
    return "Para se inscreverem, têm de aceitar o regulamento.";
  }

  return "";
}



// ==========================================================================
// validar um campo
// Escolhe a regra pelo id do campo, mostra o erro e devolve true se estiver certo
// ==========================================================================

function validarCampo(campo) {

  let mensagemErro = "";


  if (campo.id === "nome") {
    mensagemErro = validarNome(campo.value);

  } else if (campo.id === "email") {
    mensagemErro = validarEmail(campo.value);

  } else if (campo.id === "idade") {
    mensagemErro = validarIdade(campo.value);

  } else if (campo.id === "percurso") {
    mensagemErro = validarPercurso(campo.value, campoIdade.value);

  } else if (campo.id === "telefone") {
    mensagemErro = validarTelefone(campo.value);

  } else if (campo.id === "regulamento") {
    mensagemErro = validarRegulamento(campo.checked);
  }


  // Escreve o erro no parágrafo do campo (ex.: #erro-nome)
  const paragrafoErro = document.querySelector("#erro-" + campo.id);
  paragrafoErro.textContent = mensagemErro;


  if (mensagemErro === "") {
    campo.removeAttribute("aria-invalid");
    return true;

  } else {
    campo.setAttribute("aria-invalid", "true");
    return false;
  }
}



// ==========================================================================
// Missão 2: submit
// ==========================================================================

formulario.addEventListener("submit", (evento) => {

  evento.preventDefault(); // a página não recarrega
  elementoMensagem.textContent = "";


  let primeiroErrado = null;


  for (const campo of camposValidados) {

    const certo = validarCampo(campo);

    if (certo === false && primeiroErrado === null) {
      primeiroErrado = campo;
    }

  }


  if (primeiroErrado !== null) {
    primeiroErrado.focus();
    return;
  }


  inscrever();
});



for (const campo of camposValidados) {

  // Ao sair do campo, valida sempre
  campo.addEventListener("blur", () => {
    validarCampo(campo);
  });


  // Ao escrever, só valida outra vez se o campo já tinha erro
  campo.addEventListener("input", () => {

    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }

  });

}


// A idade muda a regra do percurso
campoIdade.addEventListener("input", () => {

  if (campoPercurso.getAttribute("aria-invalid") === "true") {
    validarCampo(campoPercurso);
  }

  atualizarPreco();
});


campoPercurso.addEventListener("input", atualizarPreco);


function calcularPreco(percurso, idade) {

  const preco = PRECOS[percurso];


  if (Number(idade) < IDADE_MEIO_PRECO) {
    return preco / 2;
  }

  return preco;
}


function atualizarPreco() {

  const semPercurso = campoPercurso.value === "";
  const idadeErrada = validarIdade(campoIdade.value) !== "";


  if (semPercurso || idadeErrada) {
    elementoPreco.textContent = "—";
    return;
  }


  elementoPreco.textContent = calcularPreco(
    campoPercurso.value,
    campoIdade.value
  );
}



// ====================================
//  a lista de inscritos
// ====================================

function inscrever() {

  const inscrito = {
    dorsal: proximoDorsal,
    nome: campoNome.value.trim(),
    email: campoEmail.value.trim(),
    idade: Number(campoIdade.value),
    percurso: campoPercurso.value,
    telefone: campoTelefone.value,
    preco: calcularPreco(campoPercurso.value, campoIdade.value),
  };


  inscritos.push(inscrito);
  proximoDorsal = proximoDorsal + 1;


  desenharInscritos();

  elementoMensagem.textContent =
    "Inscrição feita! " + inscrito.nome + " tem o dorsal " + inscrito.dorsal + ".";

  formulario.reset();
  atualizarPreco();
}


function removerInscrito(inscrito) {

  const posicao = inscritos.indexOf(inscrito);
  inscritos.splice(posicao, 1);


  elementoMensagem.textContent =
    "A inscrição de " + inscrito.nome + " foi removida.";

  desenharInscritos();
}


function desenharInscritos() {

  listaInscritos.textContent = ""; // apaga a lista


  for (const inscrito of inscritos) {

    const item = document.createElement("li");


    // textContent: se alguém escrever <b>, aparece como texto
    const texto = document.createElement("span");

    texto.textContent =
      "Dorsal " + inscrito.dorsal + ": " + inscrito.nome + ", " +
      inscrito.percurso + " (" + inscrito.preco + " escudos)";


    const botao = document.createElement("button");

    botao.type = "button";
    botao.className = "botao botao-secundario";
    botao.textContent = "Remover";
    botao.setAttribute("aria-label", "Remover a inscrição de " + inscrito.nome);

    botao.addEventListener("click", () => {
      removerInscrito(inscrito);
    });


    item.append(texto, botao);
    listaInscritos.append(item);
  }


  // A frase só aparece com a lista vazia
  semInscritos.hidden = inscritos.length > 0;
}

atualizarPreco();
desenharInscritos();
