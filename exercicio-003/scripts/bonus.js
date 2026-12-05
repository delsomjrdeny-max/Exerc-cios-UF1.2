// ==========================================================================
// Desafio Bónus: Adivinha o Número
// ==========================================================================

function jogar() {
    const segredo = Math.floor(Math.random() * 100) + 1;
    let tentativas = 0;
    let palpite;

    while (palpite !== segredo) {
        const resposta = prompt("Adivinha o número secreto (1 a 100):");

        if (resposta === null) {
            console.log(`Desististe! O número secreto era ${segredo}.`);
            return;
        }

        palpite = Number(resposta);

        if (isNaN(palpite) || resposta.trim() === "") {
            console.log("Isso não é um número válido. Tenta outra vez!");
            continue;
        }

        tentativas++;

        if (palpite < segredo) {
            console.log(`O número secreto é MAIOR do que ${palpite}.`);
        } else if (palpite > segredo) {
            console.log(`O número secreto é MENOR do que ${palpite}.`);
        } else {
            console.log(`Parabéns! Acertaste no número ${segredo} em ${tentativas} tentativa(s)!`);
        }
    }
}

jogar();