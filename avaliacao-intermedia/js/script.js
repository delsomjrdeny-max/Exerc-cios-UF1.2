// ==========================================================================
// Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
// Nome do formando:Erik Montrond Andrade ...
// ==========================================================================

// Já está feita: devolve a data de hoje no formato do campo de data
// ("2026-12-01"). As datas neste formato comparam-se como texto:
// "2026-11-30" < "2026-12-01" dá true.

function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

//========== valores fixos do passeio=============//
const PRECO_ADULTO = 2500;
const PRECO_CRIANCA = 1500;
const MAXIMO_PESSOAS = 10;
const MAXIMO_COMENTARIOS = 200;

// =================liga as variaveis ao elemento do formulario===================//
const formulario = document.querySelector("#formulario");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoAdultos = document.querySelector("#adultos");
const campoCriancas = document.querySelector("#criancas");
const campoEncontro = document.querySelector("#encontro");
const campoComentarios = document.querySelector("#comentarios");
const campoTermos = document.querySelector("#termos");

// ==================liga as variaveis as areas onde mostra os resultados=================//
const textoTotal = document.querySelector("#total");
const textoContador = document.querySelector("#contador");
const listaInscricoes = document.querySelector("#lista-inscricoes");
const semInscricoes = document.querySelector("#sem-inscricoes");
const mensagem = document.querySelector("#mensagem");

// ==========================// array para guardar as inscricoes// ==========================
const inscricoes = [];

// ==================// funcoes de validacao=====================//

function validarNome(nome) {   // ========verificar se o nome tem pelo menos 3 caracteres
  if (nome.trim().length < 3) {
    return "Nome inválido! Insira pelo menos 3 caracteres.";
  }
  return "";
}

function validarEmail(email) {   //=============== verificar se o email esta certo
  const texto = email;
  const posicaoArroba = texto.indexOf("@");
  const posicaoPonto = texto.indexOf(".", posicaoArroba + 1);

  if (
    texto === "" ||
    texto.includes(" ") ||
    posicaoArroba < 1 ||
    posicaoPonto < posicaoArroba + 2 ||
    posicaoPonto === texto.length - 1
  ) {
    return "Email inválido! Insira um email válido.";
  }
  return "";
}

function validarTelefone(telefone) {   //============== verificar se o numero tem exatamente 7 algarismo
  if (telefone.trim().length !== 7) {
    return "Telefone inválido! O número de telefone deve conter 7 dígitos.";
  }
  return "";
}

function validarData(data) {   // =============== verificar se a data foi preenchida e nao esta no passado
  if (data === "") {
    return "Escolha a data do passeio.";
  }

  if (data < hojeEmTexto()) {
    return "A data do passeio não pode ser no passado.";
  }

  return "";
}

function validarAdultos(valorAdultos) {   // =============== verificar se os adultos sao entre 1 e 10
  const adultos = Number(valorAdultos);

  if (
    valorAdultos === "" ||
    !Number.isInteger(adultos) ||
    adultos < 1 ||
    adultos > MAXIMO_PESSOAS
  ) {
    return "O número de adultos deve ser entre 1 e 10.";
  }

  return "";
}

function validarCriancas(valorCriancas, valorAdultos) {    // =============== verificar se as criancas sao entre 0 e 10
  const criancas = Number(valorCriancas);

  if (
    valorCriancas === "" ||
    !Number.isInteger(criancas) ||
    criancas < 0 ||
    criancas > MAXIMO_PESSOAS
  ) {
    return "O número de crianças deve ser entre 0 e 10.";
  }

  const adultos = Number(valorAdultos);

  if (
    Number.isInteger(adultos) &&
    adultos >= 1 &&
    adultos + criancas > MAXIMO_PESSOAS
  ) {
    return "O total de pessoas não pode passar de 10.";
  }

  return "";
}

// =============== verificar o ponto de encontro ========//
function validarEncontro(encontro) {
  if (encontro === "") {
    return "Escolha um ponto de encontro.";
  }

  return "";
}

// =============== verificar o limite dos comentarios ========//
function validarComentarios(comentarios) {
  if (comentarios.length > MAXIMO_COMENTARIOS) {
    return "As observações não podem passar de 200 caracteres.";
  }

  return "";
}

// =============== verificar se os termos foram aceites ========//
function validarTermos(aceito) {
  if (!aceito) {
    return "Tem de aceitar as condições do passeio.";
  }

  return "";
}

// =============== verificar o campo e mostrar ou apagar o erro ========//
function validarCampo(campo) {
  let erro = "";

  if (campo.id === "nome") {
    erro = validarNome(campo.value);

  } else if (campo.id === "email") {
    erro = validarEmail(campo.value);

  } else if (campo.id === "telefone") {
    erro = validarTelefone(campo.value);

  } else if (campo.id === "data") {
    erro = validarData(campo.value);

  } else if (campo.id === "adultos") {
    erro = validarAdultos(campo.value);

  } else if (campo.id === "criancas") {
    erro = validarCriancas(campo.value, campoAdultos.value);

  } else if (campo.id === "encontro") {
    erro = validarEncontro(campo.value);

  } else if (campo.id === "comentarios") {
    erro = validarComentarios(campo.value);

  } else if (campo.id === "termos") {
    erro = validarTermos(campo.checked);
  }

  const erroElemento = document.querySelector(`#erro-${campo.id}`);

  if (erro !== "") {
    if (erroElemento) {
      erroElemento.textContent = erro;
    }
    campo.setAttribute("aria-invalid", "true");
    return false;

  } else {
    if (erroElemento) {
      erroElemento.textContent = "";
    }
    campo.removeAttribute("aria-invalid");
    return true;
  }
}

// =============== calcular o preco total dos adultos e criancas ========//
function calcularTotal() {
  if (campoAdultos.value === "" || campoCriancas.value === "") {
    return null;
  }

  const adultos = Number(campoAdultos.value);
  const criancas = Number(campoCriancas.value);

  if (
    !Number.isInteger(adultos) ||
    !Number.isInteger(criancas) ||
    adultos < 1 ||
    adultos > MAXIMO_PESSOAS ||
    criancas < 0 ||
    criancas > MAXIMO_PESSOAS ||
    adultos + criancas > MAXIMO_PESSOAS
  ) {
    return null;
  }

  let total = adultos * PRECO_ADULTO + criancas * PRECO_CRIANCA;

  const totalPessoas = adultos + criancas;

  // =============== desconto de 10% para 5 ou mais pessoas ========//
  if (totalPessoas >= 5) {
    total = total * 0.9;
  }

  return total;
}

// =============== mostrar o preco na pagina ========//
function atualizarTotal() {
  const total = calcularTotal();

  if (total === null) {
    textoTotal.textContent = "—";
  } else {
    textoTotal.textContent = total;
  }
}

function atualizarContador() {
  textoContador.textContent =
    `${campoComentarios.value.length}/${MAXIMO_COMENTARIOS} caracteres`;
}

function desenharInscricoes() {
  listaInscricoes.replaceChildren();

  semInscricoes.hidden = inscricoes.length > 0;

  for (let i = 0; i < inscricoes.length; i++) {
    const item = inscricoes[i];

    const totalPessoas = item.adultos + item.criancas;

    const li = document.createElement("li");

    li.textContent =
      `${item.nome} — ${totalPessoas} pessoa(s) · ${item.data} · ${item.encontro} · ${item.total} escudos `;

    const botaoRemover = document.createElement("button");

    botaoRemover.type = "button";
    botaoRemover.textContent = "Remover";

    botaoRemover.addEventListener("click", () => {
      inscricoes.splice(i, 1);
      desenharInscricoes();
    });

    li.append(botaoRemover);
    listaInscricoes.append(li);
  }
}

// =================Lista com todos os campos do formulário
const campos = [
  campoNome,
  campoEmail,
  campoTelefone,
  campoData,
  campoAdultos,
  campoCriancas,
  campoEncontro,
  campoComentarios,
  campoTermos,
];

//================== Valida os campos ao sair deles e enquanto a pessoa escreve
for (const campo of campos) {

  campo.addEventListener("blur", () => {        //  blur: valida quando sai do campo
    validarCampo(campo);
  });
  campo.addEventListener("input", () => {        //  input: valida enquanto escreve

    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }

    if (
      campo.id === "adultos" &&
      campoCriancas.getAttribute("aria-invalid") === "true"
    ) {
      validarCampo(campoCriancas);
    }
  });

  campo.addEventListener("change", () => {      // Evento change: valida quando o valor muda
    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }
  });
}

// Atualiza o preço quando mudam os adultos ou as crianças
campoAdultos.addEventListener("input", atualizarTotal);
campoCriancas.addEventListener("input", atualizarTotal);
campoComentarios.addEventListener("input", atualizarContador);

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  let primeiroInvalido = null;
  for (const campo of campos) {
    const valido = validarCampo(campo);

    if (!valido && primeiroInvalido === null) {
      primeiroInvalido = campo;
    }
  }

  if (primeiroInvalido !== null) {   //================ Se houver erros, vai para o primeiro campo errado
    mensagem.textContent = "";
    primeiroInvalido.focus();
    return;
  }
  const totalFinal = calcularTotal();

  //================ Cria um objeto com os dados da inscrição
  inscricoes.push({
    nome: campoNome.value.trim(),
    email: campoEmail.value.trim(),
    telefone: campoTelefone.value.trim(),
    data: campoData.value,
    adultos: Number(campoAdultos.value),
    criancas: Number(campoCriancas.value),
    encontro: campoEncontro.value,
    comentarios: campoComentarios.value.trim(),
    total: totalFinal,
  });

  desenharInscricoes();

  mensagem.textContent =
    `Obrigado, ${campoNome.value.trim()}! A sua inscrição foi registada.`;
  formulario.reset();

  //================ Atualiza o preço e o contador
  atualizarTotal();
  atualizarContador();
});

atualizarTotal();
atualizarContador();
desenharInscricoes();