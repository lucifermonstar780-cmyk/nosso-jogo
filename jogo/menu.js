// MENU INICIAL: telas, opções, partículas e som ambiente.
const menu = document.getElementById("menu");
const config = { particulas: true, rapido: false };
let selecionado = 0, origem = "principal";

const INSTRUCOES = [
  "Andar: A/D ou setas",
  "Pular: Espaço, W ou seta para cima",
  "Abrir o baú e avançar diálogos: E",
  "Pausar: Esc, P ou o botão Pausar",
  "Explore cada lugar, junte os itens e abra o baú de ouro."
];
const rotulo = (nome, ligado) => `${nome}: ${ligado ? "sim" : "não"}`;

// Cada tela é uma lista de [texto do botão, ação, ajuste com setas]
const barra = n => "◆".repeat(n) + "◇".repeat(5 - n);
function controle(nome, chave, i) {
  const mudar = v => { volume[chave] = v; aplicarVolume(); abrir("opcoes", i); };
  return [`${nome}: ${barra(volume[chave])}`,
    () => mudar((volume[chave] + 1) % 6),
    d => mudar(Math.max(0, Math.min(5, volume[chave] + d)))];
}
const TELAS = {
  principal: () => [
    ["Começar", comecar],
    ["Opções", () => abrir("opcoes")],
    ["Instruções", () => abrir("instrucoes")]
  ],
  pausa: () => [
    ["Continuar", continuar],
    ["Recomeçar", () => { reiniciar(); continuar(); iniciarJogo(); }],
    ["Opções", () => abrir("opcoes")],
    ["Menu principal", () => { reiniciar(); origem = "principal"; abrir("principal"); }]
  ],
  opcoes: () => [
    controle("Som ambiente", "musica", 0),
    controle("Sons de interação", "efeitos", 1),
    [rotulo("Partículas", config.particulas), () => { config.particulas = !config.particulas; abrir("opcoes", 2); }],
    [rotulo("Passos rápidos", config.rapido), () => { config.rapido = !config.rapido; VELOCIDADE = config.rapido ? 280 : 200; abrir("opcoes", 3); }],
    ["Voltar", () => abrir(origem)]
  ],
  instrucoes: () => [["Voltar", () => abrir("principal")]]
};
let atual = "principal";

function abrir(nome, foco = 0) {
  atual = nome; selecionado = foco;
  document.getElementById("info").replaceChildren(...(nome === "instrucoes" ? INSTRUCOES : []).map(t => {
    const p = document.createElement("p"); p.textContent = t; return p;
  }));
  document.getElementById("itens").replaceChildren(...TELAS[nome]().map(([texto, acao], i) => {
    const b = document.createElement("button");
    b.textContent = texto; b.onclick = acao;
    b.onmouseenter = b.onfocus = () => marcar(i);
    return b;
  }));
  marcar(selecionado);
}
function marcar(i) {
  const botoes = [...document.getElementById("itens").children];
  selecionado = (i + botoes.length) % botoes.length;
  botoes.forEach((b, n) => b.classList.toggle("ativo", n === selecionado));
}
function comecar() {
  if (menu.classList.contains("sumindo")) return;
  menu.classList.add("sumindo");
  setTimeout(() => { menu.hidden = true; menu.classList.remove("sumindo"); faseAtual = FASE_INICIAL; reiniciar(); iniciarJogo(); }, 900);
}
function pausar() {
  if (!jogando) return;
  jogando = false; soltarTeclas();
  origem = "pausa"; menu.hidden = false; abrir("pausa");
  requestAnimationFrame(animar);
}
function continuar() { menu.hidden = true; jogando = true; }
document.getElementById("pausar").onclick = e => { e.target.blur(); pausar(); };

addEventListener("keydown", e => {
  const k = e.key.toLowerCase();
  if (menu.hidden) { if (!e.repeat && (k === "escape" || k === "p")) pausar(); return; }
  if (menu.classList.contains("sumindo")) return;
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "s", "enter", " ", "e", "escape"].includes(k)) e.preventDefault();
  if (k === "arrowup" || k === "w") marcar(selecionado - 1);
  if (k === "arrowdown" || k === "s") marcar(selecionado + 1);
  const ajuste = TELAS[atual]()[selecionado][2];
  if (ajuste && (k === "arrowleft" || k === "arrowright")) ajuste(k === "arrowleft" ? -1 : 1);
  if (!e.repeat && ["enter", " ", "e"].includes(k)) document.getElementById("itens").children[selecionado].click();
  if (k === "escape" || (k === "p" && atual === "pausa")) {
    if (atual === "pausa") continuar(); else abrir(atual === "opcoes" ? origem : "principal");
  }
});

// Esporos verdes subindo no escuro
const fundo = document.getElementById("esporos"), f = fundo.getContext("2d");
const esporos = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5, v: .0002 + Math.random() * .0006 }));
function animar(t) {
  if (menu.hidden) return;
  fundo.width = innerWidth; fundo.height = innerHeight;
  if (config.particulas) for (const p of esporos) {
    p.y = (p.y - p.v + 1) % 1;
    f.fillStyle = "#bfe8d6"; f.shadowColor = "#6fd0a8"; f.shadowBlur = 12;
    f.globalAlpha = .35 + .3 * Math.sin(t / 700 + p.x * 20);
    f.beginPath(); f.arc(p.x * fundo.width + Math.sin(t / 1500 + p.r * 9) * 12, p.y * fundo.height, p.r, 0, 7); f.fill();
  }
  requestAnimationFrame(animar);
}
abrir("principal");
requestAnimationFrame(animar);
