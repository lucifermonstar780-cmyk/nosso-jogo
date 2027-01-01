// HISTÓRIA E FASE: mude textos, carta, capivaras e churros aqui.
const NOMES = { voce: "Gabs", amor: "Marcos" };

const INTRO = [
  ["Bilhete do Marcos", "Meu amor, deixei um baú de ouro esperando por você do outro lado do lago. Junte os churros pelo caminho para abri-lo.\n\nTem uma coisa lá dentro que eu quero muito que você leia."]
];

const CARTA = [
  ["Carta do Marcos", `Meu amor,
Foi aqui que tivemos nosso primeiro encontro. Um lugar que, talvez, para muitas pessoas seja apenas um parque, mas que para nós guarda o início de uma história que eu jamais imaginaria que se tornaria tão linda! Foi aqui que demos nosso primeiro beijo, lembra?
Desde então, voltamos um monte de vezes. Caminhamos, conversamos, tomamos tereré, e claro, comemos nossos queridos churros. E acho bonito pensar que um lugar que já era especial por ter sido nosso primeiro encontro continue sendo um símbolo de paz e dias quentes com meu amor do lado.
Agora vamos para outros lugares e cenários que eu considero especiais.
Com todo meu amor,
Marcos ❤️`]
];

// 0 = começa no parque; 1 = laboratório, 2 = Brasília, 3 = nossa casa (útil para testar)
const FASE_INICIAL = 0;

const INTRO_LAB = [
  ["Bilhete do Marcos", "Meu amor, este experimento é seu. Encontre os erlenmeyers entre os livros para abrir o baú de ouro no fim do laboratório."]
];
const CARTA_LAB = [
  ["Carta do Marcos", `Meu amor,
Toda pesquisa começa com uma pergunta, uma hipótese e a curiosidade de descobrir algo novo.
Se alguém me perguntasse qual foi a descoberta mais inesperada da minha vida, provavelmente eu não saberia responder de imediato. Mas hoje tenho uma hipótese: encontrar você foi uma das coisas mais extraordinárias que já me aconteceram.
Não sei exatamente quais variáveis fizeram nossos caminhos se cruzarem, nem conseguiria reproduzir esse experimento em laboratório. Mas sei que, desde então, muita coisa mudou.
E se existe algo que aprendi com a ciência, é que algumas descobertas abrem portas para perguntas ainda maiores.
Talvez o nosso amor seja assim: uma investigação que não precisa chegar a uma conclusão, porque sempre haverá algo novo para descobrir.
Com amor,
Marcos.`]
];

const INTRO_BSB = [
  ["Bilhete do Marcos", "Meu amor, agora o nosso destino é Brasília. Recolha todas as bandeirinhas pelo alto dos prédios para abrir o baú de ouro."]
];
const CARTA_BSB = [
  ["Carta do Marcos", `Meu amor,
Dessa vez, nossa investigação nos levou para muito mais longe!
Brasília foi um daqueles lugares que tivemos a oportunidade de conhecer juntos, explorando uma cidade completamente diferente e agora isso faz parte da nossa história.
Entre seus monumentos, avenidas e edifícios tão peculiares, descobrimos um pouco mais sobre o mundo e, quem sabe, sobre as possibilidades que o futuro reserva para nós.
Lembro de como é interessante pensar nos lugares que ainda podemos conhecer, nas cidades que ainda podemos explorar e nas histórias que ainda temos para contar.
Se existe algo que eu gostaria de fazer tantas vezes quanto possível, é conhecer o mundo ao seu lado.
E, por favor, não se esqueça de recolher todas as bandeirinhas. Nosso próximo destino ainda está esperando!
Com amor,
Marcos.`]
];

const FALA_CASA = [
  ["Marcos", "Meu amor, eu poderia ter criado infinitos cenários, inventado centenas de desafios e colocado milhares de objetos escondidos pelo caminho. Poderia ter recriado todos os lugares que já visitamos e até aqueles que ainda queremos conhecer."],
  ["Marcos", "Mas, no final, eu queria que você chegasse aqui.\nEm casa."],
  ["Marcos", "Porque, dentre todos os lugares que conhecemos, existe algo muito especial na possibilidade de simplesmente estar junto. Sem precisar de grandes aventuras, viagens ou acontecimentos extraordinários."],
  ["Marcos", "Gosto de pensar que estamos construindo algo que vai muito além das lembranças que já temos. Ainda temos tantas coisas para viver, tantos lugares para conhecer e tantas versões de nós mesmos para descobrir."],
  ["Marcos", "E, se eu pudesse escolher novamente alguém para compartilhar tudo isso, escolheria você."],
  ["Marcos", "Obrigado por fazer parte da minha história, por compartilhar a sua comigo e por transformar tantos momentos comuns em lembranças que quero guardar."],
  ["Marcos", "Feliz aniversário de namoro, meu amor.\nEssa aventura termina aqui, mas a nossa história continua.\nEu te amo, meu dengo lengo meu xengo lengo. ❤️"]
];

// plataformas: x = borda esquerda, y = altura do topo, anda = vai e vem
const FASES = [
  {
    tipo: "parque", nome: "Parque do Lago", subtitulo: "onde tudo começou", itemNome: "Churros",
    intro: INTRO, carta: CARTA, largura: 2600, bau: 2420,
    margens: [[0, 450], [1030, 1280], [2040, 2600]],
    plataformas: [{ x:520 }, { x:690 }, { x:870 }, { x:1360 }, { x:1530, anda:30 }, { x:1710 }, { x:1880, anda:30 }],
    itens: [[300,370], [565,310], [915,300], [1155,300], [1405,310], [1575,300], [1755,290], [2200,370]]
  },
  {
    tipo: "lab", nome: "Laboratório de Pesquisa", subtitulo: "uma nova hipótese", itemNome: "Erlenmeyers",
    intro: INTRO_LAB, carta: CARTA_LAB, largura: 2700, bau: 2500,
    margens: [[0, 400], [1180, 1400], [2150, 2700]],
    plataformas: [{ x:470, y:370 }, { x:630, y:330 }, { x:800, y:300 }, { x:960, y:340 },
      { x:1470, y:360 }, { x:1620, y:310, anda:25 }, { x:1790, y:280 }, { x:1960, y:330, anda:25 }],
    itens: [[280,370], [515,310], [845,240], [1005,280], [1290,370], [1835,215], [2005,270]]
  },
  {
    tipo: "brasilia", nome: "Brasília", subtitulo: "muito mais longe", itemNome: "Bandeirinhas",
    intro: INTRO_BSB, carta: CARTA_BSB, largura: 2800, bau: 2600,
    margens: [[0, 380], [1200, 1420], [2220, 2800]],
    plataformas: [{ x:450, y:370 }, { x:620, y:330 }, { x:790, y:290 }, { x:990, y:330 },
      { x:1490, y:350 }, { x:1660, y:300 }, { x:1830, y:260 }, { x:2000, y:310 }],
    itens: [[260,370], [495,310], [835,230], [1035,270], [1310,370], [1875,200], [2045,250]]
  },
  {
    tipo: "casa", nome: "Nossa Casa", subtitulo: "o melhor lugar", itemNome: "",
    intro: FALA_CASA, largura: 800, bau: -999,
    margens: [[0, 800]], plataformas: [], itens: []
  }
];
