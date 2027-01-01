// SOM: piano de fundo (composição original) e brilho mágico nas interações.
// Para usar um áudio seu, coloque um arquivo "musica.mp3" nesta pasta.
const volume = { musica: 3, efeitos: 3 }; // de 0 a 5
let ctx = null, ganhoMusica, ganhoEfeitos, passo = 0, proxima = 0, temArquivo = false;
const arquivo = new Audio("musica.mp3");
arquivo.loop = true;
arquivo.oncanplay = () => temArquivo = true;

// Cada linha é um compasso; os números são notas MIDI (60 = dó central)
const PIANO = [
  [50, 57, 62, 66, 73, 66, 62, 57],
  [47, 54, 59, 62, 69, 62, 59, 54],
  [43, 50, 59, 66, 71, 66, 59, 50],
  [45, 52, 57, 62, 64, 61, 57, 52]
];

function nota(midi, quando, duracao, forca, destino) {
  const f = 440 * 2 ** ((midi - 69) / 12);
  [[1, 1], [2, .25], [3, .08]].forEach(([harmonico, peso]) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = f * harmonico;
    g.gain.setValueAtTime(0, quando);
    g.gain.linearRampToValueAtTime(forca * peso, quando + .01);
    g.gain.exponentialRampToValueAtTime(.0001, quando + duracao);
    o.connect(g); g.connect(destino); o.start(quando); o.stop(quando + duracao);
  });
}
function aplicarVolume() {
  if (!ctx) return;
  ganhoMusica.gain.value = volume.musica / 5;
  ganhoEfeitos.gain.value = volume.efeitos / 5;
  arquivo.volume = volume.musica / 5;
}
// Navegadores só liberam áudio depois de um clique ou tecla
function ligarSom() {
  if (ctx) return ctx.resume();
  ctx = new AudioContext();
  ganhoMusica = ctx.createGain(); ganhoEfeitos = ctx.createGain();
  ganhoMusica.connect(ctx.destination); ganhoEfeitos.connect(ctx.destination);
  aplicarVolume();
  proxima = ctx.currentTime + .1;
  setInterval(() => {
    if (temArquivo) { if (arquivo.paused) arquivo.play().catch(() => {}); return; }
    if (proxima < ctx.currentTime) proxima = ctx.currentTime + .05;
    while (proxima < ctx.currentTime + 1.2) {
      const compasso = PIANO[Math.floor(passo / 8) % PIANO.length];
      nota(compasso[passo % 8], proxima, 2.4, .12, ganhoMusica);
      passo++; proxima += .42;
    }
  }, 200);
}
function magia() {
  ligarSom();
  [84, 88, 91, 96].forEach((m, i) => nota(m, ctx.currentTime + i * .05, .5, .07, ganhoEfeitos));
}
addEventListener("pointerdown", magia);
addEventListener("keydown", e => {
  if (!e.repeat && ["e", " ", "enter", "1", "2", "3"].includes(e.key.toLowerCase())) magia();
  else ligarSom();
});
