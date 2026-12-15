// ==========================================================================
// Desafio Bónus: Criar uma Conta
// ==========================================================================

const MINIMO_CARACTERES = 8; // o tamanho mínimo da palavra-passe

// Escrevam o vosso código por baixo desta linha

// scripts/bonus.js
// Mantenham a constante MINIMO_CARACTERES (8) que já lá está.
// ATENÇÃO: confirmem no bonus.html se os ids/seletores abaixo são estes
// e mudem-nos aqui se forem diferentes.

const formulario = document.querySelector("#conta");
const campoUtilizador = document.querySelector("#utilizador");
const campoPalavraPasse = document.querySelector("#palavra-passe");
const campoRepeticao = document.querySelector("#repeticao");
const botaoMostrar = document.querySelector("#mostrar");
const elementoMensagem = document.querySelector("#mensagem");
// Os três <li> das regras, pela ordem: 8 caracteres, maiúscula, algarismo
const itensRegras = document.querySelectorAll("#regras li");

const camposValidados = [campoUtilizador, campoPalavraPasse, campoRepeticao];

// ---------- Regras da palavra-passe ----------
function temMaiuscula(texto) {
  for (const caracter of texto) {
    if (caracter >= "A" && caracter <= "Z") {
      return true;
    }
  }
  return false;
}

function temAlgarismo(texto) {
  for (const caracter of texto) {
    if (caracter >= "0" && caracter <= "9") {
      return true;
    }
  }
  return false;
}

function regrasCumpridas(texto) {
  return [
    texto.length >= MINIMO_CARACTERES,
    temMaiuscula(texto),
    temAlgarismo(texto),
  ];
}

// Muda a classe E o texto: a cor sozinha não chega a quem não a vê
function atualizarRegras() {
  const estados = regrasCumpridas(campoPalavraPasse.value);

  for (let i = 0; i < itensRegras.length; i++) {
    const item = itensRegras[i];
    const cumprida = estados[i];
    item.classList.toggle("cumprida", cumprida);
    item.querySelector(".estado").textContent = cumprida
      ? "Cumprida:"
      : "Falta:";
  }
}

// ---------- Mostrar / esconder ----------
function esconderPalavraPasse() {
  campoPalavraPasse.type = "password";
  botaoMostrar.textContent = "Mostrar";
  botaoMostrar.setAttribute("aria-pressed", "false");
}

botaoMostrar.addEventListener("click", () => {
  const estaEscondida = campoPalavraPasse.type === "password";
  campoPalavraPasse.type = estaEscondida ? "text" : "password";
  botaoMostrar.textContent = estaEscondida ? "Esconder" : "Mostrar";
  botaoMostrar.setAttribute("aria-pressed", estaEscondida ? "true" : "false");
});

// ---------- Validação ----------
function validarUtilizador(valor) {
  if (valor.length < 3 || valor.length > 15 || valor.indexOf(" ") !== -1) {
    return "O nome de utilizador tem de ter de 3 a 15 caracteres, sem espaços.";
  }
  return "";
}

function validarPalavraPasse(valor) {
  const estados = regrasCumpridas(valor);
  if (estados.includes(false)) {
    return "A palavra-passe tem de cumprir as três regras.";
  }
  return "";
}

function validarRepeticao(valor, palavraPasse) {
  if (valor === "" || valor !== palavraPasse) {
    return "A repetição tem de ser igual à palavra-passe.";
  }
  return "";
}

function validarCampo(campo) {
  let mensagemErro = "";

  switch (campo.id) {
    case "utilizador":
      mensagemErro = validarUtilizador(campo.value);
      break;
    case "palavra-passe":
      mensagemErro = validarPalavraPasse(campo.value);
      break;
    case "repeticao":
      mensagemErro = validarRepeticao(campo.value, campoPalavraPasse.value);
      break;
  }

  document.querySelector("#erro-" + campo.id).textContent = mensagemErro;

  if (mensagemErro === "") {
    campo.removeAttribute("aria-invalid");
    return true;
  }
  campo.setAttribute("aria-invalid", "true");
  return false;
}

// ---------- Eventos ----------
campoPalavraPasse.addEventListener("input", () => {
  atualizarRegras();
  
  // A repetição depende da palavra-passe
  if (campoRepeticao.getAttribute("aria-invalid") === "true") {
    validarCampo(campoRepeticao);
  }
});

for (const campo of camposValidados) {
  campo.addEventListener("blur", () => {
    validarCampo(campo);
  });
  campo.addEventListener("input", () => {
    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }
  });
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  elementoMensagem.textContent = "";

  let primeiroErrado = null;
  for (const campo of camposValidados) {
    const certo = validarCampo(campo);
    if (!certo && primeiroErrado === null) {
      primeiroErrado = campo;
    }
  }

  if (primeiroErrado !== null) {
    primeiroErrado.focus();
    return;
  }

  const nome = campoUtilizador.value;
  elementoMensagem.textContent = "Conta criada para " + nome + ".";
  formulario.reset();
  atualizarRegras();
  esconderPalavraPasse();
});

atualizarRegras();
