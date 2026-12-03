const cardsData = [
  { name: "O Imperador", image: "imagens/imperador.webp" },
  { name: "A Torre", image: "imagens/torre.webp" },
  { name: "O Cavaleiro", image: "imagens/cavaleiro.jpg" },
  { name: "O Diabo", image: "imagens/diabo.jpg" },
  { name: "A Sacerdotisa", image: "imagens/sacerdotisa.webp" }
];

const board = document.querySelector("#board");
const movesText = document.querySelector("#moves");
const pairsText = document.querySelector("#pairs");
const message = document.querySelector("#message");
let first = null, second = null, moves = 0, pairs = 0, locked = false, hideTimer;

function shuffle(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function makeCard(data, number) {
  const button = document.createElement("button");
  button.className = "card";
  button.type = "button";
  button.setAttribute("aria-label", `Carta ${number + 1}, fechada`);
  button.dataset.name = data.name;
  button.innerHTML = `<span class="inner">
    <span class="side back" aria-hidden="true"></span>
    <span class="side front"><img src="${data.image}" alt="${data.name}"></span>
  </span>`;
  button.addEventListener("click", () => reveal(button));
  return button;
}

function reveal(card) {
  if (locked || card === first || card.classList.contains("open") || card.classList.contains("done")) return;
  card.classList.add("open");
  card.setAttribute("aria-label", card.dataset.name);

  if (!first) { first = card; return; }
  second = card;
  moves++;
  movesText.textContent = moves;

  if (first.dataset.name === second.dataset.name) {
    first.classList.add("done");
    second.classList.add("done");
    first.disabled = second.disabled = true;
    pairs++;
    pairsText.textContent = `${pairs}/5`;
    clearTurn();
    message.textContent = pairs === 5 ? `Parabéns! Você venceu em ${moves} jogadas!` : "Você encontrou um par!";
  } else {
    locked = true;
    message.textContent = "As cartas são diferentes. Tente outra vez!";
    hideTimer = setTimeout(() => {
      first.classList.remove("open");
      second.classList.remove("open");
      first.setAttribute("aria-label", "Carta fechada");
      second.setAttribute("aria-label", "Carta fechada");
      clearTurn();
    }, 900);
  }
}

function clearTurn() { first = null; second = null; locked = false; }

function newGame() {
  clearTimeout(hideTimer);
  first = second = null; moves = pairs = 0; locked = false;
  movesText.textContent = "0";
  pairsText.textContent = "0/5";
  message.textContent = "Escolha duas cartas para começar.";
  board.replaceChildren();
  shuffle([...cardsData, ...cardsData]).forEach((data, i) => board.appendChild(makeCard(data, i)));
}

document.querySelector("#restart").addEventListener("click", newGame);
newGame();
