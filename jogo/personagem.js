// GABS: desenhado em SVG (80 x 140). Edite formas e cores aqui.
function svgGabs(passo, pulo, jaleco, mascara, marcos) {
  const T = 'stroke="#14110f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"';
  const p = (d, cor, extra = T) => `<path d="${d}" fill="${cor}" ${extra}/>`;
  const l = (d, cor, w = 1) => `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round"/>`;

  // perna: quadril fixo, tornozelo se move; no pulo o joelho dobra
  const perna = (dx, sobe, cor) => {
    const x = 40 + dx, y = 128 - sobe;
    return p(`M34 84 Q${33 + dx * .3} 104 ${x - 6} ${y} L${x + 3} ${y} Q${47 + dx * .4} 106 47 84 Z`, cor)
      + l(`M${37 + dx * .45} 104 q4 3 8 0 M${38 + dx * .5} 108 q3 1 5 -1 M${x - 5} ${y - 7} q4 3 8 1 M${x - 5} ${y - 3} q3 2 7 0`, "#11131a")
      + l(`M${36 + dx * .2} 90 q3 8 ${1 + dx * .2} 12`, "#565b6b")
      + p(`M${x - 7} ${y} L${x + 3} ${y} Q${x + 12} ${y + 2} ${x + 12} ${y + 7} L${x - 7} ${y + 7} Z`, "#e8e4da")
      + l(`M${x - 6} ${y + 5} H${x + 11} M${x} ${y + 1} l4 2`, "#8d877c");
  };
  const braco = (giro, cor) => `<g transform="rotate(${giro} 38 52)">`
    + p("M33 49 Q43 47 44 56 L43 68 L45 80 L36 82 L33 69 Z", cor)
    + l("M34 66 q5 4 10 1 M34 70 q4 1 7 -2 M36 76 q4 2 8 0 M35 56 q3 4 7 4", "#4a382d", 1.1)
    + l("M36 53 q-1 7 1 11", "#b39a86", 1.3)
    + p("M36 80 L45 78 L45 83 L36 85 Z", "#4f3d31")
    + p("M37 84 Q44 82 44 88 Q42 93 39 91 Q36 89 37 84 Z", "#f2d5bf") + "</g>";

  const magro = '<g transform="translate(40.5 0) scale(.78 1) translate(-40.5 0)">';
  const abas = p("M27 85 L38 87 L35 108 Q29 109 23 105 Z M55 85 L44 88 L48 108 Q54 108 59 104 Z", "#86695a")
    + l("M30 91 l-2 13 M52 91 l3 12", "#4a382d") + l("M28 78 h8 M47 78 h8", "#4a382d", 1.4);
  const curto = p("M30 24 Q28 10 42 9 Q54 9 54 20 Q49 15 43 16 Q36 16 34 21 L33 27 L31 27 Z", "#17120f")
    + l("M34 13 q5 -3 10 -2 M47 12 q4 1 5 4", "#4a4240", 1);
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="420" viewBox="0 0 80 140">`
    + magro + braco(passo * 1.6 + pulo * 30, "#6a5243")
    + perna(-passo, pulo * 10, "#262a36") + perna(passo, pulo * 4, "#343948")
    // casaco
    + p("M32 45 Q40 42 50 45 Q58 48 57 60 Q54 72 57 87 Q48 92 41 89 Q33 92 25 87 Q28 72 25 60 Q24 48 32 45 Z", "#86695a")
    + p("M32 45 Q24 48 25 60 Q28 72 25 87 L33 89 Q31 70 34 50 Z", "#6c5346", "")
    + p("M27 51 Q31 47 35 47 L33 60 L26 62 Z M48 46 Q56 48 57 58 L50 60 Z", "#d5cdc1", "")
    + l("M42 50 Q40 68 42 89", "#d5cdc1", 1.4)
    + l("M28 66 q6 3 11 1 M29 72 q5 0 8 -3 M55 65 q-6 4 -11 2 M54 73 q-5 0 -8 -2 M27 80 q7 3 13 0 M55 80 q-6 3 -12 1 M45 55 q4 5 9 5", "#4a382d", 1.1)
    + l("M29 69 q4 1 7 0 M52 69 q-4 1 -6 0 M46 76 q3 2 7 1", "#b39a86", 1.1)
    + p("M26 84 Q41 90 56 84 L57 88 Q48 93 41 90 Q33 93 25 88 Z", "#5c463a")
    + (jaleco ? abas : "") + "</g>"
    // pescoço e gola
    + p("M36 35 L47 35 L47 47 Q42 51 36 46 Z", "#e6c4ad")
    + p("M31 45 Q33 42 36 43 Q41 53 47 44 Q51 43 52 46 Q46 57 42 56 Q35 54 31 45 Z", "#9a7c6b")
    // rosto
    + p("M30 21 Q31 11 42 11 Q53 12 53 23 Q53 31 49 36 Q46 40 43 40 Q37 39 33 33 Q30 28 30 21 Z", "#f7ddc8")
    + p("M33 25 q-5 -2 -4 4 q1 5 6 3 Z", "#f0cdb6")
    + (mascara ? p("M30 23 Q38 19 46 23 Q50 20 54 23 Q54 30 49 30 Q47 27 45 30 Q35 33 30 27 Z", "#1f8a62")
      + '<g fill="#fff"><ellipse cx="42.5" cy="26.5" rx="3" ry="2.4"/><ellipse cx="50" cy="26.3" rx="2.4" ry="2.2"/></g>' : "")
    + l("M39.5 23 q3 -1.6 5.5 -.3 M48 22.700 q2 -1 3.800 .2", "#4a2d1e", 1.2)
    + `<ellipse cx="42.500" cy="26.500" rx="1.700" ry="1.900" fill="#8a4a16"/><ellipse cx="50" cy="26.300" rx="1.400" ry="1.800" fill="#8a4a16"/>`
    + `<g fill="#fff"><circle cx="43" cy="25.800" r=".5"/><circle cx="50.400" cy="25.600" r=".5"/></g>`
    + l("M40 25 q2.500 -1.500 5 0 M48.300 24.800 q1.800 -1 3.400 .2", "#241710", .9)
    + l("M47 27 q1.800 3.500 -.5 4", "#c79b83", .8) + l("M43.500 34.500 q2.800 1.800 5.500 -.2", "#9c5a4c", 1)
    + (marcos ? "" : l("M43 33 q3 -1 6.500 0", "#8b6b58", .5))
    + `<g fill="#ee9f8f" opacity=".35"><ellipse cx="39" cy="31" rx="2.600" ry="1.500"/><ellipse cx="51" cy="31" rx="1.500" ry="1.200"/></g>`
    // cabelo curto e ondulado, com mecha na testa
    + (marcos ? curto : p("M30 29 Q25 24 27 18 Q26 11 33 9 Q37 3 45 6 Q53 5 55 12 Q58 17 53 22 Q53 17 49 15 Q49 19 45 20 Q47 17 45 14 Q41 20 34 19 Q35 23 33 26 L32 24 Q30 25 30 29 Z", "#5d3a27")
    + l("M31 15 q4 -6 10 -6 M44 9 q6 -1 9 4 M30 21 q0 -4 3 -6 M37 16 q4 -1 7 -5", "#93654a", 1.2)
    // fones
    + l("M34 44 Q42 55 50 44", "#17181c", 3)
    + `<g fill="#1c1d22" ${T}><ellipse cx="33" cy="47" rx="4.500" ry="5.500" transform="rotate(25 33 47)"/><ellipse cx="51" cy="47" rx="4" ry="5.500" transform="rotate(-25 51 47)"/></g>`
    + l("M31 45 q1 -2 3 -2 M50 44 q2 0 3 2", "#6d707a", 1))
    + magro + braco(-passo * 1.6 - pulo * 40, "#86695a") + "</g>"
    + "</svg>";
  if (jaleco) for (const [de, para] of Object.entries(JALECO)) svg = svg.replaceAll(de, para);
  if (marcos) for (const [de, para] of Object.entries(MARCOS)) svg = svg.replaceAll(de, para);
  return svg;
}
const MARCOS = { "#f7ddc8": "#a9714c", "#f0cdb6": "#9a6441", "#e6c4ad": "#945f3e", "#f2d5bf": "#a46c48",
  "#c79b83": "#734830", "#9c5a4c": "#6b302b", "#8a4a16": "#26170d", "#86695a": "#2f6b58", "#6c5346": "#245445",
  "#d5cdc1": "#2a6150", "#4a382d": "#173a30", "#b39a86": "#5c9a85", "#5c463a": "#1f4a3d", "#9a7c6b": "#3d7c68",
  "#6a5243": "#234f42", "#4f3d31": "#1f4a3d" };
const JALECO = { "#86695a": "#f1f4f2", "#6c5346": "#d3ddda", "#d5cdc1": "#dde6e3", "#4a382d": "#94a8a4",
  "#b39a86": "#ffffff", "#5c463a": "#dbe3e0", "#9a7c6b": "#fbfcfb", "#6a5243": "#c5d1ce", "#4f3d31": "#d3ddda" };
const quadro = (passo, pulo, jaleco, mascara) => {
  const img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgGabs(passo, pulo, jaleco, mascara));
  return img;
};
const conjunto = (j, m) => ({ parado: quadro(0, 0, j, m), pulo: quadro(6, 1, j, m), andar: [9, 4, -9, -4].map(v => quadro(v, 0, j, m)) });
const GABS = { parque: conjunto(false), lab: conjunto(true), brasilia: conjunto(false, true) };
const MARCOS_IMG = (() => { const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgGabs(0, 0, false, false, true)); return img; })();
GABS.casa = GABS.parque;
