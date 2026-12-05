// ==========================================================================
// A Hiace para o Interior
// ==========================================================================

// 2. Pedir o destino e definir nome e preço base com switch
const opcaoDestino = prompt(
    "Escolha o destino a partir da Praia:\n" +
    "1 - Assomada (250$00)\n" +
    "2 - Tarrafal (500$00)\n" +
    "3 - Pedra Badejo (200$00)\n" +
    "4 - Cidade Velha (100$00)"
);

let nomeDestino = "";
let precoBase = 0;
let destinoValido = true;

switch (opcaoDestino) {
    case "1":
        nomeDestino = "Assomada";
        precoBase = 250;
        break;
    case "2":
        nomeDestino = "Tarrafal";
        precoBase = 500;
        break;
    case "3":
        nomeDestino = "Pedra Badejo";
        precoBase = 200;
        break;
    case "4":
        nomeDestino = "Cidade Velha";
        precoBase = 100;
        break;
    default:
        alert("Esse destino não existe.");
        destinoValido = false;
}

// Continuar apenas se o destino for válido
if (destinoValido) {
    // 3. Pedir idade, hora e bagagem
    const idade = Number(prompt("Idade do passageiro:"));
    const hora = Number(prompt("Hora da viagem (0 a 23):"));
    const bagagemInput = prompt("Leva bagagem grande? (s/n)");

    // Validar idade e hora
    if (isNaN(idade) || idade < 0 || isNaN(hora) || hora < 0 || hora > 23) {
        alert("Erro: A idade ou a hora introduzida não são válidas.");
    } else {
        // 4. Calcular o bilhete
        let total = precoBase;
        let tipoTarifa = "Normal";

        if (idade < 5) {
            total = 0;
            tipoTarifa = "Grátis (< 5 anos)";
        } else if (idade < 12 || idade >= 65) {
            total = precoBase / 2;
            tipoTarifa = "Meia tarifa (< 12 ou >= 65 anos)";
        }

        // Acréscimo de bagagem grande
        const temBagagem = bagagemInput && bagagemInput.trim().toLowerCase() === "s";
        if (temBagagem) {
            total += 100;
        }

        // Acréscimo de viagem noturna (>= 19h ou < 6h)
        const eNoturna = hora >= 19 || hora < 6;
        if (eNoturna) {
            total += 50;
        }

        // 5. Mostrar o resumo
        const resumo =
            `--- RESUMO DO BILHETE ---\n` +
            `Destino: ${nomeDestino}\n` +
            `Hora: ${hora}h\n` +
            `Tarifa: ${tipoTarifa}\n` +
            `Bagagem grande: ${temBagagem ? "Sim (+100 escudos)" : "Não"}\n` +
            `Viagem noturna: ${eNoturna ? "Sim (+50 escudos)" : "Não"}\n` +
            `Total a pagar: ${total} escudos`;

        alert(resumo);
        console.log(resumo);
    }
}