const gapSeries = {
  ...cloneSagaSeries,
  webAnnual: ["web-of-spider-man-annual-1", "Web of Spider-Man Annual"],
  hobgoblin: ["spider-man-hobgoblin-lives-1", "Spider-Man: Hobgoblin Lives"],
  deadMan: ["spider-man-dead-man-s-hand-1", "Spider-Man: Dead Man's Hand"],
  venomAgenda: ["spider-man-the-venom-agenda-1", "Spider-Man: The Venom Agenda"],
  teamUp2: ["marvel-team-up-2", "Marvel Team-Up (1997)"],
  amazing2: ["amazing-2", "The Amazing Spider-Man (1999)"],
  peter: ["peter-parker-spider-man-1", "Peter Parker: Spider-Man (1999)"],
  amazingAnnual: ["amazing-spider-man-annual-1", "The Amazing Spider-Man Annual"],
  peterAnnual: ["peter-parker-spider-man-annual-1", "Peter Parker: Spider-Man Annual"],
  thor: ["thor-2", "Thor (1998)"],
  spiderWoman: ["spider-woman-3", "Spider-Woman (1999)"],
  goblinRevenge: ["spider-man-revenge-of-the-green-goblin-1", "Spider-Man: Revenge of the Green Goblin"],
  mysterio: ["spider-man-mysterio-manifesto-1", "Spider-Man: The Mysterio Manifesto"],
  lifeline: ["spider-man-lifeline-1", "Spider-Man: Lifeline"],
  webspinners: ["webspinners-tales-of-spider-man-1", "Webspinners: Tales of Spider-Man"],
  unlimited2: ["spider-man-unlimited-2", "Spider-Man Unlimited (1999)"]
};

// Independent stories follow a suggested sequence within the publication window.
// Numbered crossovers follow the chapter order of the original issues.
const gapPhases = {
  before: [
    {
      title: "Crisis of Conscience / The Savaging",
      order: [
        ["web", 104, 106], ["spider", 38, 40], ["spectacular", 204, 206],
        ["amazing", 381, 382], ["unlimited", 3], ["amazing", 383, 385],
        ["web", 107, 108], ["spider", 41, 43], ["spectacular", 207, 208],
        ["unlimited", 4], ["amazing", 386, 388], ["web", 109, 111], ["spider", 44],
        ["spectacular", 209, 210]
      ]
    },
    {
      title: "Pursuit / Live and Let Die",
      order: [
        ["spider", 45], ["spectacular", 211], ["web", 112], ["amazing", 389], ["unlimited", 5],
        ["amazing", 390, 393], ["spectacular", 212, 213], ["spider", 46, 49],
        ["web", 113, 116], ["webAnnual", 10], ["unlimited", 6],
        ["spectacular", 214, 216], ["spider", 50]
      ]
    }
  ],
  clone: cloneSagaVolumes,
  after: [
    {
      title: "After Revelations / Hobgoblin Lives",
      order: [
        ["spider", 76], ["amazing", 419], ["sensational", 12], ["spectacular", 242],
        ["deadMan", 1], ["hobgoblin", 1, 3], ["amazing", 420], ["spider", 77],
        ["sensational", 13], ["spectacular", 243], ["unlimited", 15], ["teamUp", 6],
        ["amazing", 421], ["spider", 78], ["sensational", 14], ["spectacular", 244],
        ["amazing", 422], ["spider", 79], ["sensational", 15], ["spectacular", 245],
        ["amazing", 423], ["spider", 80], ["sensational", 16], ["spectacular", 246],
        ["unlimited", 16], ["teamUp", 7],
        ["amazing", 424], ["spider", 81], ["sensational", 17], ["spectacular", 247]
      ]
    },
    {
      title: "The Daily Bugle / Venom",
      order: [
        ["amazing", 425], ["spider", 82], ["sensational", 18], ["spectacular", 248],
        ["teamUp2", 1], ["unlimited", 17],
        ["amazing", 426], ["spider", 83], ["sensational", 19], ["spectacular", 249],
        ["teamUp2", 2], ["amazing", 427], ["spider", 84], ["sensational", 20], ["spectacular", 250],
        ["teamUp2", 3], ["amazing", 428], ["spider", 85], ["sensational", 21], ["spectacular", 251],
        ["unlimited", 18], ["amazing", 429], ["spider", 86], ["sensational", 22], ["spectacular", 252],
        ["teamUp2", 4, 5], ["amazing", 430, 431], ["venomAgenda", 1],
        ["spider", 87], ["sensational", 23, 24], ["spectacular", 253], ["teamUp2", 6, 7], ["unlimited", 19]
      ]
    },
    {
      title: "Spider-Hunt / Identity Crisis",
      order: [
        ["spider", 88], ["spectacular", 254],
        ["sensational", 25], ["amazing", 432], ["spider", 89], ["spectacular", 255],
        ["sensational", 26], ["amazing", 433], ["spider", 90], ["spectacular", 256],
        ["sensational", 27], ["amazing", 434], ["spider", 91], ["spectacular", 257],
        ["sensational", 28], ["amazing", 435], ["spider", 92], ["spectacular", 258],
        ["amazing", 436], ["unlimited", 20]
      ]
    },
    {
      title: "Goblins at the Gate / The Final Chapter",
      order: [
        ["sensational", 29, 30], ["spider", 93], ["spectacular", 259, 261],
        ["unlimited", 21], ["amazing", 437], ["spider", 94], ["sensational", 31],
        ["amazing", 438, 439], ["spider", 95], ["unlimited", 22],
        ["sensational", 32], ["amazing", 440], ["spider", 96], ["spectacular", 262], ["sensational", 33],
        ["amazing", 441], ["spider", 97], ["spectacular", 263], ["spider", 98]
      ]
    }
  ],
  relaunch: [
    {
      title: "The Next Chapter",
      order: [
        ["amazing2", 1], ["peter", 1], ["thor", 8], ["peter", 2], ["amazing2", 2],
        ["amazing2", 3], ["peter", 3], ["amazing2", 4], ["peter", 4], ["amazing2", 5], ["peter", 5],
        ["amazing2", 6], ["peter", 6], ["amazingAnnual", 1999],
        ["amazing2", 7], ["peter", 7], ["amazing2", 8], ["peter", 8], ["amazing2", 9], ["peter", 9]
      ]
    },
    {
      title: "The Next Chapter / Shadrac",
      order: [
        ["peterAnnual", 1999], ["amazing2", 10], ["peter", 10], ["amazing2", 11], ["peter", 11],
        ["amazing2", 12], ["peter", 12], ["amazing2", 13], ["peter", 13], ["amazing2", 14], ["peter", 14],
        ["amazing2", 15], ["peter", 15], ["amazing2", 16], ["peter", 16], ["amazing2", 17], ["peter", 17],
        ["amazing2", 18], ["peter", 18], ["amazing2", 19], ["peter", 19], ["spiderWoman", 9],
        ["amazingAnnual", 2000]
      ]
    },
    {
      title: "Revenge of the Green Goblin / Mary Jane",
      order: [
        ["amazing2", 20], ["peter", 20], ["amazing2", 21], ["peter", 21], ["peterAnnual", 2000],
        ["amazing2", 22], ["peter", 22], ["amazing2", 23], ["peter", 23], ["amazing2", 24], ["peter", 24],
        ["goblinRevenge", 1, 3], ["amazing2", 25], ["peter", 25], ["amazing2", 26], ["peter", 26],
        ["mysterio", 1, 3], ["amazing2", 27], ["peter", 27], ["lifeline", 1, 3],
        ["amazing2", 28], ["peter", 28], ["amazing2", 29], ["peter", 29], ["amazingAnnual", 2001]
      ]
    }
  ],
  parallel: [{
    title: "Webspinners / Spider-Man Unlimited",
    order: [["webspinners", 1, 18], ["unlimited2", 1, 4]]
  }]
};

const gapSources = [
  ["Triunfo y tragedia (Panini)", "https://www.panini.es/media/paniniFiles/11-NovedadesPaniniNoviembre_LQ_2.pdf", "es"],
  ["El Espectacular Spiderman de DeMatteis y Buscema (Panini)", "https://www.panini.es/media/paniniFiles/06-Novedades-junio-2023.pdf", "es"],
  ["Web of Spider-Man (1985)", "https://www.comics.org/series/3059/details/timeline/", "en"],
  ["Pursuit", "https://my.comics.org/issue/54914/", "en"],
  ...cloneSagaSources,
  ["Marvel Team-Up (1997)", "https://www.comics.org/series/5802/overview/", "en"],
  ["Identity Crisis", "https://my.comics.org/story_arc/120/", "en"],
  ["The Gathering of Five / The Final Chapter", "https://www.comics.org/issue/2130910/", "en"],
  ["The Next Chapter", "https://www.comics.org/series/177526/", "en"],
  ["Revenge of the Green Goblin", "https://www.comics.org/issue/2384607/", "en"]
];

const gapBoundary = [
  ["The Amazing Spider-Man (1999) #30 (471)", "https://www.comics.org/issue/937257/?display=list", "en"],
  ["Vuelta a casa · Marvel Saga TPB (Panini)", "https://www.panini.es/media/paniniFiles/2023-01-Novedades-Enero-01.pdf", "es"]
];

const gapGuideLabels = {
  es: ["De Web a Straczynski (1993–2001)", "Propuesta de tomos desde Web of Spider-Man #104 hasta el inicio de Straczynski. Los cruces siguen el orden de sus capítulos. Para las historias independientes, el orden es sugerido.", "Antes de la Saga del Clon", "Saga del Clon", "Después de la Saga del Clon", "Relanzamiento de 1999", "Historias paralelas", "Inicio de Straczynski y Morlun", "Bloques con números por publicar", "Por incluir en el tomo", "Ruta ya cubierta o anunciada"],
  en: ["From Web to Straczynski (1993–2001)", "This proposal runs from Web of Spider-Man #104 to the start of Straczynski’s run. Crossovers follow chapter order; standalone stories have a suggested sequence.", "Before the Clone Saga", "Clone Saga", "After the Clone Saga", "The 1999 relaunch", "Parallel stories", "The start of Straczynski’s run and Morlun", "Volumes with issues still to collect", "Issues to collect", "Covered or announced"],
  pt: ["De Web a Straczynski (1993–2001)", "A proposta vai de Web of Spider-Man #104 ao início da fase de Straczynski. Os cruzamentos seguem a ordem dos capítulos e as histórias independentes têm uma sequência sugerida.", "Antes da Saga do Clone", "Saga do Clone", "Depois da Saga do Clone", "Relançamento de 1999", "Histórias paralelas", "Início da fase de Straczynski e Morlun", "Volumes com edições ainda a reunir", "Edições a reunir", "Já reunido ou anunciado"],
  fr: ["De Web à Straczynski (1993–2001)", "La proposition va de Web of Spider-Man #104 au début de la période Straczynski. Les crossovers suivent l’ordre des chapitres, et les récits indépendants ont un ordre suggéré.", "Avant la Saga du Clone", "Saga du Clone", "Après la Saga du Clone", "Relance de 1999", "Récits parallèles", "Début de la période Straczynski et Morlun", "Tomes avec des numéros à recueillir", "Numéros à recueillir", "Déjà recueilli ou annoncé"],
  it: ["Da Web a Straczynski (1993–2001)", "La proposta va da Web of Spider-Man #104 all’inizio della gestione Straczynski. Gli incroci seguono l’ordine dei capitoli; per le storie autonome viene suggerita una sequenza.", "Prima della Saga del Clone", "Saga del Clone", "Dopo la Saga del Clone", "Il rilancio del 1999", "Storie parallele", "Inizio della gestione Straczynski e Morlun", "Volumi con numeri da raccogliere", "Numeri da raccogliere", "Già raccolto o annunciato"],
  de: ["Von Web bis Straczynski (1993–2001)", "Der Vorschlag reicht von Web of Spider-Man #104 bis zum Beginn von Straczynskis Reihe. Crossover folgen der Kapitelabfolge. Für eigenständige Geschichten gibt es eine Leseempfehlung.", "Vor der Klon-Saga", "Klon-Saga", "Nach der Klon-Saga", "Neustart 1999", "Parallele Geschichten", "Beginn von Straczynskis Reihe und Auftritt von Morlun", "Bände mit noch nicht gesammelten Ausgaben", "Noch zu sammelnde Ausgaben", "Gesammelt oder angekündigt"],
  ru: ["От Web до Стражински (1993–2001)", "План охватывает выпуски от Web of Spider-Man #104 до начала серии Стражински. Кроссоверы идут по главам, самостоятельные истории — в предлагаемом порядке.", "До Саги о клонах", "Сага о клонах", "После Саги о клонах", "Перезапуск 1999 года", "Параллельные истории", "Начало серии Стражински и появление Морлана", "Тома с ещё не собранными выпусками", "Выпуски для сборника", "Собрано или анонсировано"],
  ja: ["Webからストラジンスキー期まで（1993〜2001年）", "Web of Spider-Man #104からストラジンスキー期の開始までの収録案です。クロスオーバーは章の順に並べ、独立した話には読む順番を提案しています。", "クローン・サーガの前", "クローン・サーガ", "クローン・サーガの後", "1999年の再始動", "並行シリーズ", "ストラジンスキー期の開始とモーランの登場", "未収録号がある巻", "収録候補の号", "収録済みまたは刊行予定"],
  zh: ["从 Web 到斯特拉辛斯基（1993–2001）", "方案从 Web of Spider-Man #104 开始，到斯特拉辛斯基篇开篇为止。联动按章节顺序阅读，独立故事采用建议顺序。", "克隆传奇之前", "克隆传奇", "克隆传奇之后", "1999 年重启", "并行故事", "斯特拉辛斯基篇开篇与魔伦登场", "仍有待收录期号的卷", "待收录期号", "已收录或已公布"]
};

const collectedAvailabilityLabels = {
  es: ["Falta publicar", "Publicado en otro tomo", "Pendiente en la colección Marvel Team-Up"],
  en: ["Awaiting publication", "Published in another book", "Pending in the Marvel Team-Up collection"],
  pt: ["Falta publicar", "Publicado em outro volume", "Pendente na coleção Marvel Team-Up"],
  fr: ["À publier", "Publié dans un autre tome", "En attente dans la collection Marvel Team-Up"],
  it: ["Da pubblicare", "Pubblicato in un altro volume", "In attesa nella collana Marvel Team-Up"],
  de: ["Noch zu veröffentlichen", "In einem anderen Band veröffentlicht", "In der Marvel-Team-Up-Reihe noch offen"],
  ru: ["Ожидает публикации", "Опубликовано в другом томе", "Ожидает выхода в серии Marvel Team-Up"],
  ja: ["刊行待ち", "別の巻に収録済み", "Marvel Team-Upのコレクションでは未収録"],
  zh: ["待出版", "已在另一册出版", "Marvel Team-Up 合集待收录"]
};
