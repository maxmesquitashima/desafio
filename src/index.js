const player1 = {
  NOME: "Mario",
  VELOCIDADE: 4,
  MANOBRABILIDADE: 3,
  PODER: 3,
  PONTOS: 0,
};
const player2 = {
  NOME: "Luigi",
  VELOCIDADE: 3,
  MANOBRABILIDADE: 4,
  PODER: 4,
  PONTOS: 0,
};

const rollDice = () => Math.floor(Math.random() * 6) + 1;

async function getRandomBlock() {
  const blocks = ["RETA", "CURVA", "CONFRONTO"];
  return blocks[Math.floor(Math.random() * blocks.length)];
}

// Helper para exibir resultados de forma padronizada
const logResult = (p, block, dice, attr) =>
  console.log(`${p.NOME} 🎲 ${block}: ${dice} + ${attr} = ${dice + attr}`);

async function playRaceEngine(p1, p2) {
  const SKILL_MAP = {
    RETA: "VELOCIDADE",
    CURVA: "MANOBRABILIDADE",
    CONFRONTO: "PODER",
  };

  for (let round = 1; round <= 5; round++) {
    console.log(`\n--- 🏁 Rodada ${round} ---`);
    const block = await getRandomBlock();
    const attr = SKILL_MAP[block];

    console.log(`Bloco sorteado: ${block}`);

    const d1 = rollDice();
    const d2 = rollDice();

    logResult(p1, attr.toLowerCase(), d1, p1[attr]);
    logResult(p2, attr.toLowerCase(), d2, p2[attr]);

    const total1 = d1 + p1[attr];
    const total2 = d2 + p2[attr];

    if (block === "CONFRONTO") {
      // Lógica de Confronto: quem perde, perde ponto
      if (total1 > total2 && p2.PONTOS > 0) {
        p2.PONTOS--;
        console.log(`🥊 ${p1.NOME} venceu! ${p2.NOME} perdeu 1 ponto.`);
      } else if (total2 > total1 && p1.PONTOS > 0) {
        p1.PONTOS--;
        console.log(`🥊 ${p2.NOME} venceu! ${p1.NOME} perdeu 1 ponto.`);
      } else {
        console.log(
          total1 === total2
            ? "🤝 Empate!"
            : "🥊 Alguém venceu, mas o outro não tinha pontos."
        );
      }
    } else {
      // Lógica de Velocidade/Manobrabilidade: quem ganha, soma ponto
      if (total1 > total2) {
        p1.PONTOS++;
        console.log(`🏆 ${p1.NOME} marcou um ponto!`);
      } else if (total2 > total1) {
        p2.PONTOS++;
        console.log(`🏆 ${p2.NOME} marcou um ponto!`);
      }
    }
  }
}

async function declareWinner(p1, p2) {
  console.log(
    `\n--- PLACAR FINAL ---\n${p1.NOME}: ${p1.PONTOS}\n${p2.NOME}: ${p2.PONTOS}`
  );
  if (p1.PONTOS > p2.PONTOS) console.log(`\n🏆 ${p1.NOME} VENCEU!`);
  else if (p2.PONTOS > p1.PONTOS) console.log(`\n🏆 ${p2.NOME} VENCEU!`);
  else console.log("\n🤝 EMPATE!");
}

(async () => {
  console.log(
    `🚨 Corrida entre ${player1.NOME} e ${player2.NOME} começando...\n`
  );
  await playRaceEngine(player1, player2);
  await declareWinner(player1, player2);
})();
