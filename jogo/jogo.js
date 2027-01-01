// MOTOR: plataforma 2D com pulo, câmera, churros e baú.
const tela = document.getElementById("tela"), c = tela.getContext("2d");
const $ = id => document.getElementById(id);
let faseAtual = FASE_INICIAL, FASE = FASES[faseAtual];
let VELOCIDADE = 200, jogando = false;
const PULO = 580, GRAVIDADE = 1500, CHAO = 400;
const heroi = {}, teclas = {}, pegos = new Set();
let fila = [], aoTerminar = null, fim = false, camera = 0, antes = 0, anuncio = 0, plataformas = [];

// ---------- Diálogos ----------
function falar(falas, depois) { fila = [...falas]; aoTerminar = depois || null; avancar(); }
function avancar() {
  if ($("opcoes").children.length) return;
  const fala = fila.shift();
  if (fala) return mostrar(...fala);
  $("caixa").hidden = true;
  const f = aoTerminar; aoTerminar = null; if (f) f();
}
function mostrar(quem, texto) {
  $("caixa").hidden = false; $("caixa").classList.toggle("carta", quem.startsWith("Carta"));
  $("caixa").classList.toggle("fala", FASE.tipo === "casa");
  $("nome").textContent = quem; $("texto").textContent = texto;
  $("caixa").scrollTop = 0;
}

// ---------- Estado ----------
function contador() {
  const li = document.createElement("li");
  li.textContent = `${FASE.itemNome}: ${pegos.size}/${FASE.itens.length}`;
  $("inventario").replaceChildren(...(FASE.itens.length ? [li] : []));
}
function soltarTeclas() { Object.keys(teclas).forEach(k => teclas[k] = false); }
function renascer(x) { Object.assign(heroi, { x, y: CHAO, vy: 0, lado: 1, noChao: true, sobre: null, salvo: x }); }
let cena = 0, acabou = false;
function reiniciar() {
  cena = 0; acabou = false;
  jogando = false; soltarTeclas(); renascer(90); pegos.clear(); contador();
  fila = []; aoTerminar = null; fim = false; camera = 0; anuncio = 0;
  FASE = FASES[faseAtual];
  plataformas = FASE.plataformas.map((k, i) => ({ ...k, base: k.x, fase: i, alto: k.y || CHAO, y: k.y || CHAO }));
  $("caixa").hidden = true; $("opcoes").replaceChildren(); $("local").textContent = FASE.nome;
}
function fimDoJogo() {
  acabou = fim = true;
  mostrar("", "Obrigado por jogar esta história.");
  const b = document.createElement("button");
  b.textContent = "Reviver a nossa aventura";
  b.onclick = () => { faseAtual = 0; reiniciar(); iniciarJogo(); };
  $("opcoes").replaceChildren(b);
}
function iniciarJogo() { jogando = true; anuncio = 3.5; }

function interagir() {
  if (Math.abs(heroi.x - FASE.bau) > 70 || !heroi.noChao) return;
  const faltam = FASE.itens.length - pegos.size;
  if (faltam) return falar([["Bilhete do Marcos", `Ainda faltam ${faltam} ${FASE.itemNome.toLowerCase()} para o baú abrir.`]]);
  fim = true;
  falar(FASE.carta, () => {
    const proxima = faseAtual + 1 < FASES.length;
    mostrar("Fim desta parada", proxima ? "Há outro lugar especial esperando." : "O próximo lugar especial ainda está por vir.");
    const b = document.createElement("button");
    b.textContent = proxima ? "Próxima parada" : "Jogar de novo";
    b.onclick = () => { faseAtual = proxima ? faseAtual + 1 : FASE_INICIAL; reiniciar(); iniciarJogo(); };
    $("opcoes").replaceChildren(b);
  });
}

// ---------- Controles ----------
addEventListener("keydown", e => {
  if (!jogando) return;
  const k = e.key.toLowerCase();
  if (k.startsWith("arrow") || k === " ") e.preventDefault();
  teclas[k] = true;
  if (e.repeat || anuncio > 0) return;
  if (!$("caixa").hidden) { if (k === "e" || k === " " || k === "enter") { e.preventDefault(); avancar(); if (k === "enter") $("opcoes").firstChild?.click(); } return; }
  if ((k === " " || k === "w" || k === "arrowup") && heroi.noChao) { heroi.vy = -PULO; heroi.noChao = false; }
  if (k === "e") interagir();
});
addEventListener("keyup", e => teclas[e.key.toLowerCase()] = false);
addEventListener("blur", soltarTeclas);

// ---------- Física ----------
function atualizar(dt, t) {
  for (const k of plataformas) {
    const x = k.base + Math.sin(t / 900 + k.fase) * (k.anda || 0);
    const y = k.alto + (FASE.tipo === "brasilia" ? 0 : Math.sin(t / 500 + k.fase) * 4);
    if (heroi.sobre === k) { heroi.x += x - k.x; heroi.y = y; }
    k.x = x; k.y = y;
  }
  const dir = !!(teclas.d || teclas.arrowright) - !!(teclas.a || teclas.arrowleft);
  if (dir) heroi.lado = dir;
  heroi.andando = !!dir;
  heroi.x = Math.max(20, Math.min(FASE.largura - 20, heroi.x + dir * VELOCIDADE * dt));

  const antesY = heroi.y;
  heroi.vy += GRAVIDADE * dt; heroi.y += heroi.vy * dt;
  heroi.noChao = false; heroi.sobre = null;
  const pisos = [...FASE.margens.map(([a, b]) => ({ a, b, y: CHAO, terra: true })),
    ...plataformas.map(k => ({ a: k.x, b: k.x + 90, y: k.y, capi: k }))];
  for (const p of pisos) {
    if (heroi.vy >= 0 && antesY <= p.y + 6 && heroi.y >= p.y && heroi.x + 10 > p.a && heroi.x - 10 < p.b) {
      heroi.y = p.y; heroi.vy = 0; heroi.noChao = true; heroi.sobre = p.capi || null;
      if (p.terra) heroi.salvo = Math.max(p.a + 40, Math.min(p.b - 40, heroi.x));
    }
  }
  if (heroi.y > 470) {
    renascer(heroi.salvo);
  }
  FASE.itens.forEach(([x, y], i) => {
    if (!pegos.has(i) && Math.abs(x - heroi.x) < 28 && y > heroi.y - 80 && y < heroi.y + 10) {
      pegos.add(i); contador(); magia();
    }
  });
  camera = Math.max(0, Math.min(FASE.largura - 800, heroi.x - 360));
}

// ---------- Desenho (silhuetas, contornos de tinta e névoa) ----------
const TINTA = "#04100c";
function forma(pontos, cor, linha = 2.5) { // pontos: [x,y] ou curva [cx,cy,x,y]
  c.beginPath(); c.moveTo(...pontos[0]);
  for (const p of pontos.slice(1)) p.length === 4 ? c.quadraticCurveTo(...p) : c.lineTo(...p);
  c.closePath(); c.fillStyle = cor; c.fill();
  if (linha) { c.strokeStyle = TINTA; c.lineWidth = linha; c.lineJoin = "round"; c.stroke(); }
}
function oval(x, y, rx, ry, cor, linha = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fillStyle = cor; c.fill();
  if (linha) { c.strokeStyle = TINTA; c.lineWidth = linha; c.stroke(); }
}
function traco(x1, y1, cx, cy, x2, y2, cor, w) {
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2);
  c.strokeStyle = cor; c.lineWidth = w; c.lineCap = "round"; c.stroke();
}
function brilho(x, y, r, cor) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, cor); g.addColorStop(1, "#0000");
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}
function arvore(x, base, escala, cor, folha, t) {
  c.save(); c.translate(x, base); c.scale(escala, escala);
  forma([[-22,0],[-6,-20,-9,-90],[-14,-150,-44,-185],[-6,-160,0,-130],[4,-180,34,-215],[12,-160,10,-110],[6,-30,24,0]], cor, 0);
  for (const [fx, fy, r] of [[-48,-188,40],[0,-215,52],[42,-205,38]]) {
    for (let i = 0; i < 7; i++) oval(fx + Math.cos(i * 2.4) * r * .6, fy + Math.sin(i * 2.4) * r * .35, r * .55, r * .4, folha);
    for (let i = -2; i <= 2; i++) { // cipós balançando
      const v = Math.sin(t / 900 + i + fx) * 5;
      traco(fx + i * 16, fy + 8, fx + i * 18, fy + 45, fx + i * 16 + v, fy + 62 + (i & 1) * 22, folha, 3);
    }
  }
  c.restore();
}
function cenario(t) {
  const ceu = c.createLinearGradient(0, 0, 0, 390);
  ceu.addColorStop(0, "#071a1c"); ceu.addColorStop(.5, "#1f4a46"); ceu.addColorStop(.8, "#a8705a"); ceu.addColorStop(1, "#e9b376");
  c.fillStyle = ceu; c.fillRect(0, 0, 800, 480);
  const sol = 540 - camera * .04;
  brilho(sol, 300, 220, "#ffd9a0aa"); oval(sol, 300, 42, 42, "#ffedc4");
  for (let i = 0; i < 9; i++) arvore(i * 150 - camera * .15, 370, .75, "#29504a", "#29504acc", t);
  brilho(400, 350, 420, "#9fd8c433");
  for (let i = 0; i < 10; i++) arvore(i * 230 + 40 - camera * .45, 390, 1.1 + (i % 3) * .15, "#0c2a22", "#0e3328e0", t);
  const agua = c.createLinearGradient(0, 372, 0, 480);
  agua.addColorStop(0, "#5c6a58"); agua.addColorStop(1, "#06140f");
  c.fillStyle = agua; c.fillRect(0, 372, 800, 108);
  for (let i = 0; i < 24; i++) {
    const w = 20 + (i * 13) % 30, x = sol - w / 2 + Math.sin(t / 700 + i) * 28;
    traco(x, 378 + i * 4, x + w / 2, 376 + i * 4, x + w, 378 + i * 4, "#ffd9a077", 2);
  }
}
function capivara(k) {
  c.save(); c.translate(k.x - camera, k.y);
  forma([[0,26],[-4,0,28,0],[50,2,60,0],[66,-12,80,-8],[98,-6,97,9],[96,22,78,20],[76,42,42,42],[4,44,0,26]], "#6f4b32");
  forma([[66,-6],[64,-20,73,-11]], "#4e3222");
  oval(82, 2, 2.5, 3, TINTA); oval(83, 1, .8, .8, "#fff"); oval(94, 9, 2, 2.5, TINTA);
  for (let i = 0; i < 5; i++) traco(14 + i * 10, 10, 18 + i * 10, 7, 23 + i * 10, 11, "#a77c55", 1.5);
  c.restore();
  traco(k.x - camera - 8, 425, k.x - camera + 45, 432, k.x - camera + 104, 425, "#bfe8d677", 2);
}
function margem(a, b) {
  const x = a - camera, w = b - a;
  forma([[x, CHAO], [x + w, CHAO], [x + w - 8, 430, x + w - 3, 482], [x + 3, 482], [x + 9, 430, x, CHAO]], "#0a1d17", 3);
  for (let i = 12; i < w - 12; i += 34) oval(x + i + (i % 5) * 2, 425 + (i % 47), 13, 8, "#16342a", 2);
  c.fillStyle = "#3f7a5c"; c.fillRect(x, CHAO, w, 5);
  for (let i = 4; i < w; i += 11) traco(x + i, CHAO + 3, x + i, CHAO - 5, x + i + (i % 3) * 3 - 3, CHAO - 7 - (i % 4) * 2, "#56936f", 2);
}
function churro(x, y) {
  brilho(x, y, 30, "#ffe6a877");
  c.save(); c.translate(x, y); c.rotate(.6);
  const onda = (dx, cor, w) => { // corpo ondulado com sulcos
    c.beginPath(); c.moveTo(dx, -19);
    c.bezierCurveTo(dx + 9, -9, dx - 9, 6, dx, 19);
    c.strokeStyle = cor; c.lineWidth = w; c.lineCap = "round"; c.stroke();
  };
  onda(0, "#5a2c0c", 13); onda(0, "#c9791f", 10); onda(-2.5, "#f0b04a", 2.5); onda(2.5, "#93501a", 2);
  for (let i = 0; i < 11; i++) oval(Math.sin(i * 2.1) * 4, -17 + i * 3.4, .9, .9, "#fff3d0");
  c.restore();
}
function bau(x) {
  brilho(x, 375, 80, "#ffd76666");
  forma([[x-32,400],[x-32,372],[x+32,372],[x+32,400]], "#c9952c", 3);
  const t = fim ? 332 : 352;
  forma([[x-34,t+22],[x-34,t],[x,t-6,x+34,t],[x+34,t+22]], "#e8b84a", 3);
  for (const d of [-22, 18]) { c.fillStyle = "#fbe08a"; c.fillRect(x + d, t + 4, 4, 17); c.fillRect(x + d, 374, 4, 24); }
  forma([[x-7,370],[x+7,370],[x+7,385],[x,390,x-7,385]], "#fff0b0", 2);
}
function gabs(t) {
  const g = GABS[FASE.tipo];
  const img = !heroi.noChao ? g.pulo : heroi.andando ? g.andar[Math.floor(t / 130) % 4] : g.parado;
  c.save(); c.translate(heroi.x - camera, heroi.y); c.scale(heroi.lado, 1);
  c.drawImage(img, -32, -108, 64, 112);
  c.restore();
}
function anunciar() {
  const alfa = Math.max(0, Math.min(1, anuncio, (3.5 - anuncio) * 2));
  c.save(); c.globalAlpha = alfa;
  c.fillStyle = "#020a07cc"; c.fillRect(0, 0, 800, 480);
  c.fillStyle = "#f2fff8"; c.textAlign = "center"; c.shadowColor = "#bfe8d6"; c.shadowBlur = 18;
  c.font = "600 62px 'Grenze Gotisch', Georgia"; c.fillText(FASE.nome, 400, 240);
  c.font = "700 20px 'Cormorant Garamond', Georgia"; c.fillText(FASE.subtitulo, 400, 290);
  for (const y of [170, 315]) { traco(220, y, 400, y - 3, 580, y, "#bfe8d6", 1.5); oval(400, y - 1, 5, 5, "#bfe8d6"); }
  c.restore();
}
function laboratorio(t) {
  const fundo = c.createLinearGradient(0, 0, 0, 480);
  fundo.addColorStop(0, "#04120f"); fundo.addColorStop(1, "#123c32");
  c.fillStyle = fundo; c.fillRect(0, 0, 800, 480);
  for (let i = 0; i < 12; i++) { // janelas góticas com luar
    const x = i * 260 + 60 - camera * .2;
    forma([[x,260],[x,110],[x,60,x+50,35],[x+100,60,x+100,110],[x+100,260]], "#2d6a5e", 6);
    brilho(x + 50, 130, 90, "#bfffe433");
    traco(x + 50, 40, x + 50, 150, x + 50, 260, TINTA, 4); traco(x, 150, x + 50, 150, x + 100, 150, TINTA, 4);
  }
  for (let i = 0; i < 12; i++) { // estantes com vidrarias
    const x = i * 310 + 180 - camera * .45;
    for (const y of [180, 270, 360]) {
      c.fillStyle = "#081b15"; c.fillRect(x, y, 120, 7);
      for (let n = 0; n < 5; n++) {
        const h = 16 + (n * 11 + i * 7) % 24;
        forma([[x+8+n*22,y],[x+11+n*22,y-h],[x+17+n*22,y-h],[x+22+n*22,y]], n % 2 ? "#1f5e4b" : "#2b4f55", 1.5);
      }
    }
  }
  brilho(400, 500, 420, "#5dffb044"); // reagente derramado no chão
  c.fillStyle = "#1c6b48"; c.fillRect(0, 430, 800, 50);
  for (let i = 0; i < 18; i++) oval((i * 97 - camera + 3000) % 800, 462 - (t / 40 + i * 23) % 30, 3 + i % 3, 3 + i % 3, "#8dffc4aa");
}
function livros(k) {
  const x = k.x - camera;
  [["#7a2f3a", 0, 0], ["#2d4f73", 6, 13], ["#8a6a2a", -4, 26]].forEach(([cor, dx, dy]) => {
    const y = k.y + dy;
    forma([[x+dx,y],[x+dx+90,y],[x+dx+90,y+13],[x+dx,y+13]], cor, 2);
    c.fillStyle = "#e8dfc4"; c.fillRect(x + dx + 8, y + 3, 80, 7);
    c.fillStyle = "#d9b45a"; c.fillRect(x + dx + 3, y + 1, 2, 11);
  });
}
function erlenmeyer(x, y) {
  brilho(x, y, 30, "#8dffc466");
  forma([[x-5,y-18],[x+5,y-18],[x+5,y-6],[x+15,y+13],[x+14,y+18,x+8,y+17],[x-8,y+17],[x-14,y+18,x-15,y+13],[x-5,y-6]], "#dffff033", 2);
  forma([[x-9,y+3],[x,y,x+9,y+3],[x+14,y+14],[x+7,y+16],[x-7,y+16],[x-14,y+14]], "#46e39a", 0);
  traco(x - 7, y - 18, x, y - 18, x + 7, y - 18, "#eafff6", 3); traco(x - 4, y - 4, x - 9, y + 4, x - 11, y + 11, "#fff", 1.5);
}
function brasilia() {
  const ceu = c.createLinearGradient(0, 0, 0, 420);
  ceu.addColorStop(0, "#123a4a"); ceu.addColorStop(.6, "#4f8f8a"); ceu.addColorStop(1, "#f2b56b");
  c.fillStyle = ceu; c.fillRect(0, 0, 800, 480);
  const x = 470 - camera * .08; // Congresso Nacional
  brilho(x, 320, 300, "#ffd9a066");
  for (const d of [-26, 6]) {
    forma([[x+d,345],[x+d,90],[x+d+20,90],[x+d+20,345]], "#d8e4df", 2);
    for (let y = 100; y < 340; y += 12) { c.fillStyle = "#4d6b68"; c.fillRect(x + d + 3, y, 14, 4); }
  }
  c.fillStyle = "#d8e4df"; c.fillRect(x - 6, 200, 12, 14);
  forma([[x-165,345],[x-162,300,x-115,300],[x-68,300,x-65,345]], "#eef3ef", 2); // cúpula
  forma([[x+45,312],[x+190,312],[x+170,345,x+118,345],[x+65,345,x+45,312]], "#eef3ef", 2); // cúpula invertida
  forma([[x-230,345],[x+240,345],[x+240,362],[x-230,362]], "#c3d2cc", 2);
  c.fillStyle = "#1d4a36"; c.fillRect(0, 362, 800, 118);
  for (let i = 0; i < 16; i++) { // blocos da Esplanada
    const bx = i * 130 - camera * .35;
    forma([[bx,405],[bx,365],[bx+75,365],[bx+75,405]], "#1a3b3a", 1.5);
    for (let n = 6; n < 70; n += 12) { c.fillStyle = "#f2d58a66"; c.fillRect(bx + n, 374, 5, 20); }
  }
  c.fillStyle = "#14181c"; c.fillRect(0, 440, 800, 40);
}
function predio(a, b, topo) {
  const x = a - camera, w = b - a;
  forma([[x,topo],[x+w,topo],[x+w,482],[x,482]], "#26464a", 3);
  c.fillStyle = "#cfe0da"; c.fillRect(x - 2, topo, w + 4, 8);
  for (let i = 10; i < w - 14; i += 22)
    for (let y = topo + 18; y < 470; y += 24) { c.fillStyle = (i + y) % 5 ? "#0f2528" : "#f2d58a"; c.fillRect(x + i, y, 12, 14); }
}
function bandeira(x, y) {
  brilho(x, y, 32, "#fff3a066");
  traco(x - 16, y - 18, x - 16, y, x - 16, y + 20, "#e8e4da", 3);
  forma([[x-15,y-17],[x+19,y-17],[x+19,y+6],[x-15,y+6]], "#009b3a", 1.5);
  forma([[x+2,y-15],[x+16,y-5.5],[x+2,y+4],[x-12,y-5.5]], "#ffdf00", 0);
  oval(x + 2, y - 5.5, 5.5, 5.5, "#002776");
  traco(x - 3, y - 7, x + 2, y - 8, x + 7, y - 4, "#fff", 1.2);
}
function coracao(x, y, s, cor) {
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = cor; c.beginPath(); c.moveTo(0, 8);
  c.bezierCurveTo(-18, -4, -8, -18, 0, -7); c.bezierCurveTo(8, -18, 18, -4, 0, 8); c.fill(); c.restore();
}
function planta(x, s) {
  c.save(); c.translate(x, 400); c.scale(s, s);
  for (let i = -3; i <= 3; i++) {
    traco(0, -30, i * 8, -70, i * 17, -92 + Math.abs(i) * 11, "#2f6b45", 3);
    oval(i * 17, -92 + Math.abs(i) * 11, 9, 16, i % 2 ? "#3f8a58" : "#2f6b45", 1.5);
  }
  forma([[-20,-36],[20,-36],[14,0],[-14,0]], "#b8673f"); c.restore();
}
function casa(t) {
  c.fillStyle = "#f6f3ec"; c.fillRect(0, 0, 800, 400);
  forma([[300,70],[500,70],[500,220],[300,220]], "#17324a", 8); // janela
  oval(455, 110, 18, 18, "#ffedc4");
  traco(400, 70, 400, 145, 400, 220, "#f6f3ec", 5);
  traco(20, 18, 400, 70, 780, 18, "#5a4632", 1.5); // luzinhas
  for (let i = 1; i < 20; i++) { const u = i / 20, x = 20 + 760 * u, y = 18 + 104 * u * (1 - u); brilho(x, y + 5, 12 + Math.sin(t / 400 + i) * 3, "#ffbd4acc"); }
  for (const [x, y, s] of [[110,120,1.6],[165,165,1],[640,110,1.2],[700,170,1.7]]) coracao(x, y, s, "#c2455f");
  c.fillStyle = "#a9774e"; c.fillRect(0, 400, 800, 80);
  for (let i = 0; i < 800; i += 90) traco(i, 400, i - 15, 440, i - 30, 480, "#7d5434", 2);
  forma([[190,300],[200,272,240,272],[560,272],[600,272,610,300],[610,385],[190,385]], "#7a4c30", 3); // sofá
  forma([[215,345],[585,345],[585,385],[215,385]], "#93603d", 2);
  for (const x of [165, 585]) forma([[x,320],[x+4,305,x+25,305],[x+46,305,x+50,320],[x+50,395],[x,395]], "#6b4028", 3);
  forma([[245,305],[300,300],[305,345],[250,345]], "#d98a96", 2); forma([[500,300],[555,305],[550,345],[495,345]], "#e8dcc6", 2);
  planta(75, 1.3); planta(725, 1.5); planta(145, .8);
}
function cenaCasa(t) {
  casa(t);
  if (anuncio <= 0) cena = Math.min(1, cena + .012);
  c.drawImage(GABS.casa.parado, 270 - 51, 400 - 173, 102, 179);
  c.save(); c.globalAlpha = cena; c.translate(530, 400); c.scale(-1, 1); c.drawImage(MARCOS_IMG, -51, -173, 102, 179); c.restore();
  for (let i = 0; i < 14; i++) // corações subindo
    coracao((i * 131 + Math.sin(t / 900 + i) * 20 + 800) % 800, 460 - (t / (25 + i % 5 * 6) + i * 97) % 480, .5 + i % 3 * .25, "#d6587399");
  if (acabou) {
    c.fillStyle = "#020a0799"; c.fillRect(0, 0, 800, 200);
    c.textAlign = "center"; c.fillStyle = "#fff";
    c.font = "600 56px 'Grenze Gotisch', Georgia"; c.fillText("Fim... só da aventura", 400, 90);
    c.font = "700 24px 'Cormorant Garamond', Georgia"; c.fillText("Nossa história continua no próximo capítulo: a vida.", 400, 135);
    coracao(400, 175, 1.5, "#ff7a94");
  }
  if (anuncio > 0) anunciar();
}
function desenhar(t) {
  if (FASE.tipo === "casa") return cenaCasa(t);
  const lab = FASE.tipo === "lab";
  const bsb = FASE.tipo === "brasilia";
  if (bsb) brasilia(); else if (lab) laboratorio(t); else cenario(t);
  plataformas.forEach(bsb ? k => predio(k.x, k.x + 90, k.y) : lab ? livros : capivara);
  FASE.margens.forEach(([a, b]) => bsb ? predio(a, b, CHAO) : margem(a, b));
  FASE.itens.forEach(([x, y], i) => { if (!pegos.has(i)) (bsb ? bandeira : lab ? erlenmeyer : churro)(x - camera, y + Math.sin(t / 300 + i) * 4); });
  bau(FASE.bau - camera);
  brilho(heroi.x - camera, heroi.y - 45, 90, "#dfffee44");
  gabs(t);
  if (Math.abs(heroi.x - FASE.bau) < 70) { c.fillStyle = "#fff"; c.font = "700 20px Georgia"; c.textAlign = "center"; c.fillText("E", FASE.bau - camera, 315); }
  for (let i = 0; i < 35; i++) { // vaga-lumes
    const x = (i * 137 + Math.sin(t / 1400 + i) * 30 - camera * .7 + 4000) % 800, y = 120 + (i * 71) % 320 + Math.sin(t / 900 + i * 3) * 14;
    brilho(x, y, 7, "#d8ffe9aa");
  }
  const v = c.createRadialGradient(400, 250, 180, 400, 250, 520);
  v.addColorStop(0, "#0000"); v.addColorStop(1, "#010806dd");
  c.fillStyle = v; c.fillRect(0, 0, 800, 480);
  if (anuncio > 0) anunciar();
}
function ciclo(t) {
  const dt = Math.min((t - antes) / 1000, .03); antes = t;
  if (jogando && anuncio > 0) {
    anuncio -= dt;
    if (anuncio <= 0) {
      const casa = FASE.tipo === "casa";
      if (casa) { heroi.x = 270; heroi.lado = 1; heroi.andando = false; }
      falar(FASE.intro, casa ? fimDoJogo : undefined);
    }
  } else if (jogando && $("caixa").hidden) atualizar(dt, t);
  desenhar(t);
  requestAnimationFrame(ciclo);
}
reiniciar();
requestAnimationFrame(ciclo);
