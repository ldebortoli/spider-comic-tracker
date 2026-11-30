const gapSeries = {
  ...cloneSagaSeries,
  webAnnual: ["web-of-spider-man-annual-1", "Web of Spider-Man Annual"],
  spectacularAnnual: ["spectacular-spider-man-annual-1", "The Spectacular Spider-Man Annual"],
  untoldAnnual: ["untold-tales-of-spider-man-annual-1", "Untold Tales of Spider-Man Annual"],
  untold: ["untold-tales-of-spider-man-1", "Untold Tales of Spider-Man"],
  venomFlashback: ["venom-seed-of-darkness-1", "Venom: Seed of Darkness"],
  hobgoblin: ["spider-man-hobgoblin-lives-1", "Spider-Man: Hobgoblin Lives"],
  deadMan: ["spider-man-dead-man-s-hand-1", "Spider-Man: Dead Man's Hand"],
  venomAgenda: ["spider-man-the-venom-agenda-1", "Spider-Man: The Venom Agenda"],
  teamUp2: ["marvel-team-up-2", "Marvel Team-Up (1997)"],
  amazing2: ["amazing-2", "The Amazing Spider-Man (1999)"],
  peter: ["peter-parker-spider-man-1", "Peter Parker: Spider-Man (1999)"],
  peterAnnual: ["peter-parker-spider-man-annual-1", "Peter Parker: Spider-Man Annual"],
  spiderAnnual: ["spider-man-annual-1", "Spider-Man Annual"],
  elektraAnnual: ["peter-parker-spider-man-elektra-annual-1", "Peter Parker: Spider-Man / Elektra Annual"],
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
        ["web", 104], ["spectacularAnnual", 13], ["web", 105, 106], ["spider", 38, 40], ["spectacular", 204, 206],
        ["amazing", 381, 382], ["unlimited", 3], ["amazing", 383, 385],
        ["web", 107, 108], ["spider", 41, 43], ["spectacular", 207, 208],
        ["unlimited", 4], ["amazing", 386, 388], ["web", 109, 111], ["spider", 44],
        ["spectacular", 209, 210]
      ]
    },
    {
      title: "Pursuit / Live and Let Die",
      order: [
        ["spider", 45], ["spectacular", 211], ["web", 112], ["amazing", 389], ["amazingAnnual", 28], ["unlimited", 5],
        ["amazing", 390, 393], ["spectacular", 212, 213], ["spider", 46, 49],
        ["web", 113], ["webAnnual", 10], ["web", 114, 116], ["unlimited", 6],
        ["spectacular", 214, 216], ["spectacularAnnual", 14], ["spider", 50]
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
        ["amazing", 424], ["spider", 81], ["sensational", 17], ["spectacular", 247],
        ["amazing", -1], ["spider", -1], ["sensational", -1], ["spectacular", -1]
      ]
    },
    {
      title: "The Daily Bugle / Venom",
      order: [
        ["amazing", 425], ["spider", 82], ["sensational", 18], ["spectacular", 248],
        ["teamUp2", 1], ["unlimited", 17],
        ["amazing", 426], ["spider", 83], ["sensational", 19], ["spectacular", 249], ["spiderAnnual", 1997],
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
        ["amazing", 436], ["unlimited", 20], ["amazingAnnual", 1998], ["teamUp2", 8, 11]
      ]
    },
    {
      title: "Goblins at the Gate / The Final Chapter",
      order: [
        ["sensational", 29, 30], ["spider", 93], ["spectacular", 259, 261],
        ["unlimited", 21], ["amazing", 437], ["spider", 94], ["sensational", 31],
        ["amazing", 438, 439], ["spider", 95], ["unlimited", 22], ["elektraAnnual", 1998],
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
        ["amazing2", 6], ["peter", 6], ["amazing2", 7], ["amazingAnnual", 1999], ["peter", 7],
        ["amazing2", 8], ["peter", 8], ["peterAnnual", 1999], ["amazing2", 9], ["peter", 9]
      ]
    },
    {
      title: "The Next Chapter / Shadrac",
      order: [
        ["amazing2", 10], ["peter", 10], ["amazing2", 11], ["peter", 11],
        ["amazing2", 12], ["peter", 12], ["amazing2", 13], ["peter", 13], ["amazing2", 14], ["peter", 14],
        ["amazing2", 15], ["peter", 15], ["amazing2", 16], ["peter", 16],
        ["amazing2", 17], ["peter", 17], ["amazingAnnual", 2000],
        ["amazing2", 18], ["peter", 18], ["amazing2", 19], ["peter", 19], ["spiderWoman", 9]
      ]
    },
    {
      title: "Revenge of the Green Goblin / Mary Jane",
      order: [
        ["amazing2", 20], ["peter", 20], ["amazing2", 21], ["peter", 21],
        ["amazing2", 22], ["peter", 22], ["amazing2", 23], ["peter", 23], ["peterAnnual", 2000],
        ["amazing2", 24], ["peter", 24],
        ["goblinRevenge", 1, 3], ["amazing2", 25], ["peter", 25], ["amazing2", 26], ["peter", 26],
        ["mysterio", 1, 3], ["amazing2", 27], ["peter", 27], ["lifeline", 1, 3],
        ["amazing2", 28], ["peter", 28], ["amazing2", 29], ["peter", 29], ["amazingAnnual", 2001]
      ]
    }
  ],
  parallel: [{
    title: "Webspinners / Spider-Man Unlimited",
    order: [["webspinners", 1, 18], ["unlimited2", 1, 4],
      ["untoldAnnual", 1996], ["untold", -1], ["venomFlashback", -1], ["untoldAnnual", 1997], ["amazingAnnual", 1997]]
  }]
};

const gapSources = [
  ["Triunfo y tragedia (Panini)", "https://www.panini.es/media/paniniFiles/11-NovedadesPaniniNoviembre_LQ_2.pdf", "es"],
  ["El Espectacular Spiderman de DeMatteis y Buscema (Panini)", "https://www.panini.es/media/paniniFiles/06-Novedades-junio-2023.pdf", "es"],
  ["Web of Spider-Man (1985)", "https://www.comics.org/series/3059/details/timeline/", "en"],
  ["Pursuit", "https://my.comics.org/issue/54914/", "en"],
  ...cloneSagaSources,
  ["Marvel Team-Up (1997)", "https://www.comics.org/series/5802/overview/", "en"],
  ["The Sensational Spider-Man (1996)", "https://www.comics.org/series/5557/", "en"],
  ["Marvel Team-Up (1972)", "https://www.comics.org/series/2056/details/timeline/", "en"],
  ["Marvel Team-Up Annual", "https://www.comics.org/series/2351/covers/", "en"],
  ["Marvel Team-Up 4 (Panini)", "https://www.panini.es/shp_esp_es/marvel-gold-marvel-team-up-4-sclam236-es01.html", "es"],
  ["Veneno: Semilla de oscuridad (Panini)", "https://panini.es/media/paniniFiles/Veneno_comunicado_BAJA.pdf", "es"],
  ["Identity Crisis", "https://my.comics.org/story_arc/120/", "en"],
  ["The Gathering of Five / The Final Chapter", "https://www.comics.org/issue/2130910/", "en"],
  ["The Next Chapter", "https://www.comics.org/series/177526/", "en"],
  ["Amazing Spider-Man Annual", "https://fichas.universomarvel.com/cronologias/spiderman.html", "es"],
  ["Peter Parker: Spider-Man Annual 2000", "https://www.comics.org/issue/63107/", "en"],
  ["Las historias jamás contadas de Spiderman", "https://www.youtube.com/watch?v=JaO3lQUhn8Y&t=130s", "es"],
  ["Revenge of the Green Goblin", "https://www.comics.org/issue/2384607/", "en"]
];

const gapBoundary = [
  ["The Amazing Spider-Man (1999) #30 (471)", "https://www.comics.org/issue/937257/?display=list", "en"],
  ["Vuelta a casa · Marvel Saga TPB (Panini)", "https://www.panini.es/media/paniniFiles/2023-01-Novedades-Enero-01.pdf", "es"]
];

const gapEstimateTitles = {
  es: "Tomos estimados hasta Vuelta a casa", en: "Estimated volumes before Coming Home",
  pt: "Volumes estimados até De Volta para Casa", fr: "Tomes estimés avant Retour au foyer",
  it: "Volumi stimati prima di Tornando a casa", de: "Geschätzte Bände bis zur Heimkehr",
  ru: "Предполагаемые тома до «Возвращения домой»", ja: "「帰郷」までの推定巻数と収録案", zh: "《归家》之前的合订本估算"
};

const gapPendingAnnualsLabels = {
  es: "Anuales pendientes", en: "Annuals still to collect", pt: "Anuais pendentes",
  fr: "Annuels à recueillir", it: "Annuali da raccogliere", de: "Fehlende Jahrbücher",
  ru: "Ещё не собранные ежегодники", ja: "未収録の年刊号", zh: "待收录年刊"
};

const teamUpEstimates = [
  { order: [[91, 99], [3], [100, 109], [4], [110, 115]] },
  { order: [[116, 123], [5], [124, 133], [6], [134, 135]] },
  { order: [[136, 145], [7], [146, 150]] }
];

const gapIndexLabels = {
  es: ["Dónde está cada serie", "Marvel Team-Up clásico", "Propuesta para continuar el Marvel Gold después del tomo 4.", "Especiales Flashback de 1997", "La llegada de Karma", "Alianzas de DeMatteis", "El traje negro"],
  en: ["Find a series", "Classic Marvel Team-Up", "Proposed Marvel Gold volumes after volume 4.", "1997 Flashback issues", "Karma Arrives", "DeMatteis’s Team-Ups", "The Black Costume"],
  pt: ["Onde encontrar cada série", "Marvel Team-Up clássico", "Proposta para continuar a edição Marvel Gold após o volume 4.", "Especiais Flashback de 1997", "A chegada de Karma", "Alianças de DeMatteis", "O traje negro"],
  fr: ["Retrouver une série", "Marvel Team-Up classique", "Proposition pour poursuivre Marvel Gold après le tome 4.", "Numéros Flashback de 1997", "L’arrivée de Karma", "Les alliances de DeMatteis", "Le costume noir"],
  it: ["Dove trovare ogni serie", "Marvel Team-Up classico", "Proposta per proseguire Marvel Gold dopo il volume 4.", "Speciali Flashback del 1997", "L’arrivo di Karma", "Le alleanze di DeMatteis", "Il costume nero"],
  de: ["Wo welche Reihe steht", "Klassisches Marvel Team-Up", "Vorschlag für weitere Marvel-Gold-Bände nach Band 4.", "Flashback-Hefte von 1997", "Karmas Auftritt", "DeMatteis’ Team-Ups", "Das schwarze Kostüm"],
  ru: ["Где искать каждую серию", "Классическая серия Marvel Team-Up", "Предлагаемое продолжение Marvel Gold после тома 4.", "Спецвыпуски Flashback 1997 года", "Появление Кармы", "Команды ДеМаттеиса", "Чёрный костюм"],
  ja: ["シリーズ別の収録先", "初代Marvel Team-Up", "Marvel Gold第4巻に続く合本案。", "1997年のFlashback特別号", "カルマ登場", "デマティスの共闘編", "黒いコスチューム"],
  zh: ["按系列查找收录卷", "经典《Marvel Team-Up》", "Marvel Gold 第 4 卷之后的合编方案。", "1997 年 Flashback 特刊", "卡玛登场", "德马泰斯笔下的联手故事", "黑色战衣"]
};

// In reading-plan order, followed by the three classic Marvel Team-Up proposals.
const gapBookNotes = {
  es: "Los cruces de la etapa posterior a Matanza Máxima y la crisis de Peter por el regreso de sus padres.|La cacería de Spiderman contra el Camaleón, el Annual de Web y los números que preparan la Saga del Clon.|El regreso de Ben Reilly, con Los años perdidos como prólogo de sus primeros cruces con Peter.|Las telarañas de la vida y la muerte, el Funeral por un pulpo y el cruce Planeta de simbiontes.|El juicio de Peter, los experimentos del Chacal y el clímax de Clonación Máxima.|Los cinco reemplazos de la Araña Escarlata, el regreso de las series regulares y el debut de Sensational.|Un último viaje de Peter antes de que Ben afiance su etapa como Spiderman, con el regreso de Kaine en Redención.|Los cruces de Revelaciones cierran la Saga del Clon y el diario de Osborn repasa su papel.|Tras Revelaciones, vuelve el Duende y los especiales Flashback miran a los primeros años de Peter.|Las historias del Daily Bugle y Veneno junto a la etapa arácnida de Marvel Team-Up de 1997.|La cacería de Spiderman desemboca en sus nuevas identidades. Al cierre iría el tramo de Namor en Team-Up.|El choque entre los Duendes y el Capítulo final de las cabeceras originales de los noventa.|Los primeros números del relanzamiento de 1999 de Amazing y Peter Parker: Spider-Man, con el cruce de Thor.|La etapa de Shadrac y los cruces entre Amazing, Peter Parker: Spider-Man y Spider-Woman.|La revancha del Duende Verde, Mysterio y los últimos cruces antes de Vuelta a casa.|Las historias paralelas de Webspinners y Unlimited y los Flashback de Untold Tales y Veneno.|Del encuentro con el Motorista Fantasma al debut de Karma y los cruces de Spider-Man con los Defensores.|Alianzas de la etapa de J. M. DeMatteis, con los anuales de 1982 y 1983.|La etapa del traje negro en Team-Up, el anual con Alpha Flight y el cierre de la serie con la Patrulla-X.",
  en: "The crossovers after Maximum Carnage and Peter’s crisis over his parents’ return.|Spider-Man hunts the Chameleon, with the Web annual and the issues leading into the Clone Saga.|Ben Reilly returns, with The Lost Years as the prologue to his first encounters with Peter.|The Web of Life and Death, Funeral for an Octopus, and Planet of the Symbiotes.|Peter’s trial, the Jackal’s experiments, and the climax of Maximum Clonage.|All five Scarlet Spider replacements, the return of the regular titles, and the debut of Sensational.|Peter’s final adventure before Ben settles into the role of Spider-Man, with Kaine’s return in Redemption.|Revelations closes the Clone Saga, and Osborn’s journal accounts for his part in it.|The Hobgoblin returns after Revelations, while the Flashback issues revisit Peter’s early years.|Daily Bugle and Venom stories alongside the Spider-Man-led issues of 1997’s Marvel Team-Up.|The hunt for Spider-Man leads to his new identities. Namor’s Team-Up run follows.|The Goblins clash, and The Final Chapter closes the original 1990s titles.|The opening issues of the 1999 Amazing and Peter Parker: Spider-Man relaunches, including the Thor crossover.|Shadrac and crossovers between Amazing, Peter Parker: Spider-Man, and Spider-Woman.|The Green Goblin’s revenge, Mysterio, and the closing crossovers before Coming Home.|Parallel Webspinners and Unlimited stories and the Untold Tales and Venom Flashback issues.|Ghost Rider, Karma’s debut, and Spider-Man’s encounters with the Defenders.|Team-ups from J. M. DeMatteis’s run and the 1982 and 1983 annuals.|The black costume in Team-Up, the annual with Alpha Flight, and the X-Men in the series finale.",
  pt: "Os cruzamentos após Carnificina Máxima e a crise de Peter com a volta de seus pais.|A perseguição ao Camaleão, o anual de Web e a preparação para a Saga do Clone.|Ben Reilly retorna. The Lost Years abre seus primeiros encontros com Peter.|As teias da vida e da morte, o funeral do Doutor Octopus e o Planeta dos Simbiontes.|O julgamento de Peter, os experimentos do Chacal e o desfecho de Maximum Clonage.|As cinco séries do Aranha Escarlate, a volta das revistas regulares e a estreia de Sensational.|Uma última aventura de Peter antes de Ben assumir o papel, com a volta de Kaine em Redemption.|Revelations encerra a Saga do Clone, e o diário de Osborn explica seu papel.|O Duende Macabro volta após Revelations, com edições Flashback sobre os primeiros anos de Peter.|As histórias do Clarim Diário e de Venom ao lado de Marvel Team-Up de 1997 com o Homem-Aranha.|A caçada ao Homem-Aranha leva às suas novas identidades, seguida pela fase de Namor em Team-Up.|O confronto entre os Duendes e o capítulo final das séries originais dos anos 1990.|O início do relançamento de 1999 de Amazing e Peter Parker: Spider-Man, com o encontro com Thor.|Shadrac e os cruzamentos entre Amazing, Peter Parker: Spider-Man e Spider-Woman.|A vingança do Duende Verde, Mysterio e os últimos cruzamentos antes de De Volta para Casa.|As histórias paralelas de Webspinners e Unlimited e os Flashback de Untold Tales e Venom.|Do Motoqueiro Fantasma à estreia de Karma e aos encontros com os Defensores.|Parcerias da fase de J. M. DeMatteis e os anuais de 1982 e 1983.|O traje negro em Team-Up, o anual com a Tropa Alfa e o fim da série com os X-Men.",
  fr: "Les croisements après Maximum Carnage et la crise de Peter au retour de ses parents.|La traque du Caméléon, l’annuel de Web et les épisodes qui préparent la Saga du Clone.|Ben Reilly revient. The Lost Years sert de prologue à ses retrouvailles avec Peter.|Les toiles de la vie et de la mort, les funérailles d’Octopus et la planète des symbiotes.|Le procès de Peter, les expériences du Chacal et le dénouement de Maximum Clonage.|Les cinq séries de Scarlet Spider, le retour des titres réguliers et les débuts de Sensational.|Une dernière aventure de Peter avant que Ben prenne ses marques, avec le retour de Kaine dans Redemption.|Revelations clôt la Saga du Clone. Le journal d’Osborn détaille son rôle.|Le Super-Bouffon revient après Revelations, et les Flashback revisitent la jeunesse de Peter.|Le Daily Bugle et Venom, avec les épisodes de Marvel Team-Up de 1997 centrés sur Spider-Man.|La traque de Spider-Man le pousse à changer d’identité. Vient ensuite le passage de Namor dans Team-Up.|Les Bouffons s’affrontent et The Final Chapter clôt les séries originales des années 1990.|Les premiers épisodes des relances d’Amazing et de Peter Parker: Spider-Man en 1999, avec Thor.|Shadrac et les croisements entre Amazing, Peter Parker: Spider-Man et Spider-Woman.|La vengeance du Bouffon Vert, Mysterio et les derniers croisements avant Retour au foyer.|Les récits parallèles de Webspinners et Unlimited et les Flashback d’Untold Tales et Venom.|De Ghost Rider aux débuts de Karma et aux rencontres avec les Défenseurs.|Les alliances de l’époque de J. M. DeMatteis et les annuels de 1982 et 1983.|Le costume noir dans Team-Up, l’annuel avec la Division Alpha et la fin de la série avec les X-Men.",
  it: "Gli incroci dopo Maximum Carnage e la crisi di Peter per il ritorno dei genitori.|La caccia al Camaleonte, l’annual di Web e le storie che preparano la Saga del Clone.|Il ritorno di Ben Reilly, con The Lost Years come prologo ai suoi primi incontri con Peter.|Le tele della vita e della morte, il funerale di Octopus e il pianeta dei simbionti.|Il processo di Peter, gli esperimenti dello Sciacallo e il culmine di Maximum Clonage.|Le cinque testate di Scarlet Spider, la ripresa delle serie regolari e l’esordio di Sensational.|Un’ultima avventura di Peter prima che Ben si ambienti nel ruolo, con il ritorno di Kaine in Redemption.|Revelations chiude la Saga del Clone e il diario di Osborn ripercorre il suo ruolo.|Hobgoblin torna dopo Revelations e i Flashback raccontano i primi anni di Peter.|Il Daily Bugle e Venom insieme agli episodi di Marvel Team-Up del 1997 con Spider-Man.|La caccia a Spider-Man porta alle sue nuove identità. Seguono gli episodi di Team-Up con Namor.|Lo scontro tra Goblin e il capitolo finale delle testate originali degli anni Novanta.|L’inizio del rilancio del 1999 di Amazing e Peter Parker: Spider-Man, con un incrocio con Thor.|Shadrac e gli incroci tra Amazing, Peter Parker: Spider-Man e Spider-Woman.|La vendetta di Goblin, Mysterio e gli ultimi incroci prima di Tornando a casa.|Le storie parallele di Webspinners e Unlimited e i Flashback di Untold Tales e Venom.|Da Ghost Rider all’esordio di Karma e agli incontri con i Difensori.|Gli incontri dell’epoca di J. M. DeMatteis e gli annual del 1982 e del 1983.|Il costume nero in Team-Up, l’annual con Alpha Flight e il finale con gli X-Men.",
  de: "Die Crossover nach Maximum Carnage und Peters Krise nach der Rückkehr seiner Eltern.|Spider-Man jagt das Chamäleon. Das Web-Jahresheft und die Vorgeschichte der Klon-Saga kommen dazu.|Ben Reilly kehrt zurück. The Lost Years leitet seine ersten Begegnungen mit Peter ein.|Die Netze von Leben und Tod, Doctor Octopus’ Begräbnis und der Planet der Symbionten.|Peters Prozess, die Experimente des Schakals und der Höhepunkt von Maximum Clonage.|Alle fünf Scarlet-Spider-Ersatztitel, die Rückkehr der Heftreihen und der Start von Sensational.|Peters letztes Abenteuer vor Bens Zeit als Spider-Man und Kaines Rückkehr in Redemption.|Revelations beendet die Klon-Saga. Osborns Tagebuch zeigt seine Rolle.|Hobgoblin kehrt nach Revelations zurück. Die Flashbacks erzählen aus Peters frühen Jahren.|Daily Bugle und Venom treffen auf die Spider-Man-Ausgaben von Marvel Team-Up aus dem Jahr 1997.|Die Jagd auf Spider-Man führt zu neuen Identitäten. Danach folgen Namors Team-Up-Abenteuer.|Die Goblins treffen aufeinander, und The Final Chapter beschließt die ursprünglichen Serien der Neunziger.|Der Neustart von Amazing und Peter Parker: Spider-Man im Jahr 1999 mit dem Thor-Crossover.|Shadrac und Crossover zwischen Amazing, Peter Parker: Spider-Man und Spider-Woman.|Die Rache des Grünen Kobolds, Mysterio und die letzten Crossover vor Heimkehr.|Parallele Geschichten aus Webspinners und Unlimited sowie die Flashbacks von Untold Tales und Venom.|Von Ghost Rider über Karmas ersten Auftritt bis zu den Begegnungen mit den Defenders.|Team-Ups aus der Zeit von J. M. DeMatteis und die Jahreshefte von 1982 und 1983.|Das schwarze Kostüm in Team-Up, das Jahresheft mit Alpha Flight und das Serienende mit den X-Men.",
  ru: "Кроссоверы после «Максимальной резни» и кризис Питера из-за возвращения родителей.|Погоня за Хамелеоном, ежегодник Web и выпуски перед Сагой о клонах.|Возвращение Бена Рейли. The Lost Years служит прологом к его первым встречам с Питером.|Паутина жизни и смерти, похороны Доктора Осьминога и Планета симбиотов.|Суд над Питером, опыты Шакала и развязка Maximum Clonage.|Все пять серий Алого Паука, возвращение основных серий и дебют Sensational.|Последнее приключение Питера перед тем, как Бен освоится в роли Человека-паука, и возвращение Кейна в Redemption.|Revelations завершает Сагу о клонах, а дневник Озборна раскрывает его роль.|Хобгоблин возвращается после Revelations, а выпуски Flashback показывают ранние годы Питера.|Истории о Daily Bugle и Веноме вместе с выпусками Marvel Team-Up 1997 года о Человеке-пауке.|Охота на Человека-паука приводит к новым личинам. Далее идут выпуски Team-Up с Нэмором.|Гоблины сталкиваются, а The Final Chapter завершает первоначальные серии девяностых.|Первые выпуски перезапуска Amazing и Peter Parker: Spider-Man 1999 года и кроссовер с Тором.|Шадрак и кроссоверы Amazing, Peter Parker: Spider-Man и Spider-Woman.|Месть Зелёного гоблина, Мистерио и последние кроссоверы перед «Возвращением домой».|Параллельные истории Webspinners и Unlimited и выпуски Flashback из Untold Tales и Venom.|От встречи с Призрачным гонщиком до дебюта Кармы и историй с Защитниками.|Командные истории эпохи Дж. М. ДеМаттеиса и ежегодники 1982 и 1983 годов.|Чёрный костюм в Team-Up, ежегодник с Отрядом Альфа и финал серии с Людьми Икс.",
  ja: "マキシマム・カーネイジ後のクロスオーバーと、両親の帰還に揺れるピーター。|カメレオンの追跡、Webの年刊号、クローン・サーガ直前のエピソード。|ベン・ライリーが帰還。ピーターとの再会に先立ち、The Lost Yearsを読む。|生と死のウェブ、ドクター・オクトパスの葬儀、シンビオートの惑星。|ピーターの裁判、ジャッカルの実験、Maximum Clonageの決着。|スカーレット・スパイダーの代替5誌、本誌の復帰、Sensationalの創刊。|ベンがスパイダーマンとして定着する前のピーターの冒険と、Redemptionでのケインの帰還。|Revelationsでクローン・サーガが決着し、オズボーンの日記がその関与を振り返る。|Revelations後にホブゴブリンが帰還し、Flashback特別号でピーターの若い日々を描く。|デイリー・ビューグルとヴェノムの話に、1997年版Marvel Team-Upのスパイダーマン編を加える。|スパイダーマン狩りから新たな変装へ。続いてTeam-Upのネイモア編を読む。|ゴブリン同士の対決と、90年代の各誌を締めくくるThe Final Chapter。|1999年版AmazingとPeter Parker: Spider-Manの序盤、ソーとのクロスオーバー。|シャドラックと、Amazing、Peter Parker: Spider-Man、Spider-Womanのクロスオーバー。|グリーン・ゴブリンの復讐とミステリオ、そして「帰郷」直前のクロスオーバー。|WebspinnersとUnlimitedの並行エピソード、Untold TalesとヴェノムのFlashback特別号。|ゴーストライダーとの共闘から、カルマの初登場、ディフェンダーズとの出会いまで。|J・M・デマティス期の共闘と、1982年・1983年の年刊号。|Team-Upでの黒いコスチューム、アルファフライトとの年刊号、X-MENが登場する最終号。",
  zh: "《最大屠杀》之后的联动，以及双亲归来给彼得带来的危机。|蜘蛛侠追捕变色龙，穿插《Web》年刊和克隆传奇前夕的故事。|本·莱利归来。《失落岁月》作为他与彼得重逢的序章。|生死之网、章鱼博士的葬礼和共生体星球。|彼得受审、豺狼的实验，以及《最大克隆》的高潮。|五部猩红蜘蛛代班连载、常规连载回归和《Sensational》开篇。|本接任蜘蛛侠后逐渐站稳脚跟，彼得迎来一场告别冒险，凯恩在《救赎》中归来。|《启示》为克隆传奇收尾，奥斯本的日记交代他的角色。|霍布哥布林在《启示》后归来，Flashback 特刊回顾彼得的早年。|《号角日报》和毒液的故事，加上 1997 年《Marvel Team-Up》的蜘蛛侠篇。|蜘蛛侠遭到追捕，开始使用新身份。随后是《Team-Up》的纳摩篇。|哥布林之间的对决，以及为九十年代原连载收尾的《最终章》。|1999 年《Amazing》和《Peter Parker: Spider-Man》重启开篇，包括与雷神的联动。|沙德拉克，以及《Amazing》《Peter Parker: Spider-Man》和《Spider-Woman》的联动。|绿魔复仇、神秘客，以及《归家》前的最后几段联动。|《Webspinners》《Unlimited》的支线，以及《Untold Tales》和毒液的 Flashback 特刊。|从与恶灵骑士联手，到卡玛初登场和与捍卫者的故事。|J. M. 德马泰斯时期的联手故事，以及 1982 和 1983 年年刊。|《Team-Up》的黑色战衣篇、阿尔法战队年刊和有 X 战警登场的完结篇。"
};

// One proposed book title per volume in reading order.
const gapVolumeNames = {
  es: "La telaraña se rompe|Tras la pista del Camaleón|Poder y responsabilidad|La telaraña de la vida y la muerte|El juicio de Peter Parker|El regreso de Spiderman|La sombra de Kaine|Revelaciones|El Duende sigue vivo|Veneno en el Daily Bugle|Crisis de identidad|La reunión de los cinco|El nuevo capítulo|El fuego de Shadrac|La venganza del Duende Verde|Historias en los márgenes",
  en: "The Web Breaks|On the Chameleon’s Trail|Power and Responsibility|The Web of Life and Death|The Trial of Peter Parker|The Return of Spider-Man|Kaine’s Shadow|Revelations|Hobgoblin Lives|Venom at the Daily Bugle|Identity Crisis|The Gathering of Five|The Next Chapter|Shadrac’s Fire|Revenge of the Green Goblin|Stories from the Margins",
  pt: "A teia se rompe|No rastro do Camaleão|Poder e responsabilidade|A teia da vida e da morte|O julgamento de Peter Parker|O retorno do Homem-Aranha|A sombra de Kaine|Revelações|O Duende Macabro vive|Venom no Clarim Diário|Crise de identidade|A reunião dos cinco|O novo capítulo|O fogo de Shadrac|A vingança do Duende Verde|Histórias à margem",
  fr: "La toile se déchire|Sur la piste du Caméléon|Pouvoir et responsabilité|La toile de la vie et de la mort|Le procès de Peter Parker|Le retour de Spider-Man|L’ombre de Kaine|Révélations|Le Super-Bouffon est en vie|Venom au Daily Bugle|Crise d’identité|La réunion des cinq|Le nouveau chapitre|Le feu de Shadrac|La vengeance du Bouffon Vert|Récits en marge",
  it: "La tela si spezza|Sulle tracce del Camaleonte|Potere e responsabilità|La tela della vita e della morte|Il processo di Peter Parker|Il ritorno di Spider-Man|L’ombra di Kaine|Rivelazioni|Hobgoblin è vivo|Venom al Daily Bugle|Crisi d’identità|Il raduno dei cinque|Il nuovo capitolo|Il fuoco di Shadrac|La vendetta di Goblin|Storie ai margini",
  de: "Das Netz reißt|Auf der Spur des Chamäleons|Macht und Verantwortung|Das Netz von Leben und Tod|Der Prozess gegen Peter Parker|Die Rückkehr von Spider-Man|Kaines Schatten|Enthüllungen|Hobgoblin lebt|Venom beim Daily Bugle|Identitätskrise|Die Versammlung der Fünf|Das neue Kapitel|Shadracs Feuer|Die Rache des Grünen Kobolds|Geschichten am Rande",
  ru: "Паутина рвётся|По следу Хамелеона|Сила и ответственность|Паутина жизни и смерти|Суд над Питером Паркером|Возвращение Человека-паука|Тень Кейна|Откровения|Хобгоблин жив|Веном в «Дейли Бьюгл»|Кризис личности|Собрание пятерых|Новая глава|Огонь Шадрака|Месть Зелёного гоблина|Истории на полях",
  ja: "ほころびる蜘蛛の糸|カメレオンを追って|力と責任|生と死の蜘蛛の巣|ピーター・パーカーの裁判|スパイダーマンの帰還|ケインの影|明かされる真実|ホブゴブリンは生きている|デイリー・ビューグルのヴェノム|アイデンティティ・クライシス|五人の集い|新章|シャドラックの炎|グリーン・ゴブリンの復讐|本編の傍らの物語",
  zh: "蛛网断裂|追踪变色龙|力量与责任|生死之网|彼得·帕克受审|蜘蛛侠归来|凯恩的阴影|真相揭晓|恶鬼仍在|号角日报的毒液|身份危机|五人集会|新的篇章|沙德拉克之火|绿魔复仇|主线之外的故事"
};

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
  es: ["Falta publicar", "Publicado en otro tomo", "Marvel Team-Up 5 (estimado)"],
  en: ["Awaiting publication", "Published in another book", "Marvel Team-Up 5 (estimate)"],
  pt: ["Falta publicar", "Publicado em outro volume", "Marvel Team-Up 5 (estimativa)"],
  fr: ["À publier", "Publié dans un autre tome", "Marvel Team-Up 5 (estimation)"],
  it: ["Da pubblicare", "Pubblicato in un altro volume", "Marvel Team-Up 5 (stima)"],
  de: ["Noch zu veröffentlichen", "In einem anderen Band veröffentlicht", "Marvel Team-Up 5 (Schätzung)"],
  ru: ["Ожидает публикации", "Опубликовано в другом томе", "Marvel Team-Up 5 (предполагаемый том)"],
  ja: ["刊行待ち", "別の巻に収録済み", "Marvel Team-Up 5（推定）"],
  zh: ["待出版", "已在另一册出版", "Marvel Team-Up 5（估算）"]
};
