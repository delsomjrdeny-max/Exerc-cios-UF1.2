// ==========================================================================
// O Mealheiro para o Carnaval
// ==========================================================================

const AJUDA_DA_AVO = 500;

function pedirNumeroPositivo(pergunta) {
  let numero;

  do {
    const resposta = prompt(pergunta);

    if (resposta === null) {
      return 0;
    }
    numero = Number(resposta);
  } while (Number.isNaN(numero) || numero <= 0);

  return numero;
}

function diasParaPoupar(objetivo, porDia) {
  let total = 0;
  let dias = 0;

  while (total < objetivo) {
    dias++;
    total += porDia;

    if (dias % 7 === 0) {
      total += AJUDA_DA_AVO;
      console.log(`Semana ${dias / 7}: ${total} escudos`);
    }
  }
  return dias;
}

function semanasEDias(dias) {
  const semanas = Math.floor(dias / 7);
  const sobram = dias % 7;
  return `${semanas} semana(s) e ${sobram} dia(s)`;
}

const preco = pedirNumeroPositivo("Quanto custa a viagem (em escudos)?");
const porDia = preco === 0 ? 0 : pedirNumeroPositivo("Quanto poupam por dia?");

if (preco !== 0 && porDia !== 0) {
  const dias = diasParaPoupar(preco, porDia);
  console.log(`Precisam de ${dias} dias: ${semanasEDias(dias)}.`);
}