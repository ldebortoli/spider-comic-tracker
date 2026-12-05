const collectedCopy = {
  es: {
    tab: "Tomos grandes", title: "Tomos grandes de Spiderman", language: "Idioma de esta sección",
    intro: "Series clásicas en tomos de Panini España. Revisión del",
    covered: "Cubiertos", missing: "Faltan", estimate: "Tomos estimados", none: "Ninguno",
    partial: "Solo fragmentos", announced: "Ya anunciados", books: "Qué tomo trae cada número", pages: "págs.",
    method: "Qué se cuenta y cómo se estima", guide: "Guías de lectura Marvel (Panini)", plan: "Plan editorial 2026 (Panini)",
    scope: "Cada número USA entero cuenta una vez por volumen, según el catálogo disponible. Los anuales y especiales con cabecera propia aparecen por separado. Se incluyen tomos Panini de tapa dura desde 400 páginas y desde 240 si la editorial los identifica como integral, Omnibus o colección completa. Los fragmentos quedan fuera del total.",
    calculation: "«Falta publicar» indica que faltan historias en los tomos grandes. Un número puede completarse entre varios tomos. Marvel Team-Up lleva el conteo de su colección Marvel Gold. La estimación hasta Vuelta a casa está al final."
  },
  en: {
    tab: "Oversized collections", title: "Spider-Man oversized collections", language: "Section language",
    intro: "Classic runs in Panini Spain collections. Reviewed",
    covered: "Collected", missing: "Missing", estimate: "Estimated books", none: "None",
    partial: "Excerpts only", announced: "Announced", books: "Which book collects each issue", pages: "pp.",
    method: "What counts and how we estimate", guide: "Marvel reading guides (Panini)", plan: "2026 publishing plan (Panini)",
    scope: "Each complete US issue counts once per volume in the available catalog. Annuals and specials with their own titles appear separately. Panini hardcovers start at 400 pages, or 240 when the publisher calls them an integral, omnibus or complete collection. Excerpts stay outside the totals.",
    calculation: "“Awaiting publication” means stories still need collecting. An issue can be complete across several books. Marvel Team-Up tracks its Marvel Gold line. The estimate before Coming Home appears below."
  },
  pt: {
    tab: "Volumes grandes", title: "Volumes grandes do Homem-Aranha", language: "Idioma desta seção",
    intro: "Séries clássicas em volumes da Panini Espanha. Revisão de",
    covered: "Reunidos", missing: "Faltam", estimate: "Volumes estimados", none: "Nenhum",
    partial: "Apenas trechos", announced: "Já anunciados", books: "Qual volume traz cada edição", pages: "págs.",
    method: "O que conta e como estimamos", guide: "Guias de leitura Marvel (Panini)", plan: "Plano editorial de 2026 (Panini)",
    scope: "Cada edição completa dos EUA conta uma vez por volume no catálogo disponível. Anuais e especiais com título próprio aparecem à parte. Contam as edições Panini em capa dura a partir de 400 páginas, ou de 240 para integrais, omnibus e coleções completas. Trechos ficam fora dos totais.",
    calculation: "“Falta publicar” indica que ainda há histórias por reunir. Uma edição pode ser completada em vários volumes. Marvel Team-Up acompanha a coleção Marvel Gold. A estimativa até De Volta para Casa aparece no fim."
  },
  fr: {
    tab: "Intégrales", title: "Les intégrales Spider-Man", language: "Langue de la rubrique",
    intro: "Les séries classiques chez Panini Espagne. Vérifié le",
    covered: "Recueillis", missing: "Manquants", estimate: "Tomes estimés", none: "Aucun",
    partial: "Extraits uniquement", announced: "Déjà annoncés", books: "Les numéros dans chaque tome", pages: "p.",
    method: "Périmètre et mode de calcul", guide: "Guides de lecture Marvel (Panini)", plan: "Programme éditorial 2026 (Panini)",
    scope: "Chaque numéro américain complet compte une fois par volume du catalogue disponible. Les annuels et hors-séries ayant leur propre titre apparaissent à part. Le seuil est de 400 pages pour les éditions cartonnées Panini et de 240 pour les intégrales, omnibus et collections complètes. Les extraits sont exclus.",
    calculation: "« À publier » indique qu’il reste des récits à recueillir. Un numéro peut être complet en plusieurs tomes. Marvel Team-Up suit sa collection Marvel Gold. L’estimation avant Retour au foyer figure en bas."
  },
  it: {
    tab: "Volumi integrali", title: "I volumi integrali di Spider-Man", language: "Lingua della sezione",
    intro: "Serie classiche nei volumi Panini Spagna. Verifica del",
    covered: "Raccolti", missing: "Mancanti", estimate: "Volumi stimati", none: "Nessuno",
    partial: "Solo estratti", announced: "Già annunciati", books: "In quale volume si trova ogni numero", pages: "pp.",
    method: "Criteri di conteggio e stima", guide: "Guide di lettura Marvel (Panini)", plan: "Piano editoriale 2026 (Panini)",
    scope: "Ogni numero USA integrale conta una volta per volume nel catalogo disponibile. Annual e speciali con testata propria sono indicati a parte. Rientrano le edizioni Panini in cartonato da 400 pagine, o da 240 per integrali, omnibus e raccolte complete. Gli estratti sono esclusi.",
    calculation: "«Da pubblicare» indica che restano storie da raccogliere. Un numero può essere completo in più volumi. Marvel Team-Up segue la collana Marvel Gold. La stima fino a Tornando a casa è in fondo."
  },
  de: {
    tab: "Sammelbände", title: "Spider-Man im Sammelband", language: "Sprache dieses Bereichs",
    intro: "Klassische Serien bei Panini Spanien. Stand",
    covered: "Enthalten", missing: "Fehlend", estimate: "Geschätzte Bände", none: "Keine",
    partial: "Nur Auszüge", announced: "Bereits angekündigt", books: "Welche Ausgabe in welchem Band steht", pages: "S.",
    method: "Zählweise und Schätzung", guide: "Marvel-Leseführer (Panini)", plan: "Verlagsprogramm 2026 (Panini)",
    scope: "Jede vollständige US-Ausgabe zählt einmal pro Band im verfügbaren Katalog. Jahrbücher und Specials mit eigenem Titel erscheinen separat. Panini-Hardcover zählen ab 400 Seiten, Integralausgaben, Omnibusse und Gesamtausgaben ab 240. Auszüge bleiben außen vor.",
    calculation: "„Noch zu veröffentlichen“ bedeutet, dass noch Geschichten fehlen. Mehrere Bände können eine Ausgabe vervollständigen. Marvel Team-Up folgt seiner Marvel-Gold-Reihe. Die Schätzung bis zur Heimkehr steht unten."
  },
  ru: {
    tab: "Большие сборники", title: "Большие сборники о Человеке-пауке", language: "Язык раздела",
    intro: "Классические серии в сборниках Panini España. Проверено",
    covered: "Собрано", missing: "Не хватает", estimate: "Оценка числа томов", none: "Нет",
    partial: "Только фрагменты", announced: "Уже анонсированы", books: "В каких томах искать выпуски", pages: "стр.",
    method: "Как считаются выпуски и тома", guide: "Путеводители по комиксам Marvel (Panini)", plan: "Издательский план на 2026 год (Panini)",
    scope: "Каждый полный американский выпуск в доступном каталоге учитывается один раз в рамках своего тома. Ежегодники и спецвыпуски с собственными названиями показаны отдельно. Учитываются сборники Panini в твёрдом переплёте от 400 страниц и полные издания, интегралы и омнибусы от 240 страниц. Фрагменты не учитываются.",
    calculation: "«Ожидает публикации» означает, что часть историй ещё предстоит собрать. Выпуск может быть полным в нескольких томах. Для Marvel Team-Up учитывается серия Marvel Gold. Оценка до «Возвращения домой» приведена ниже."
  },
  ja: {
    tab: "大型総集編", title: "スパイダーマンの大型総集編", language: "このセクションの言語",
    intro: "Panini Españaの大型総集編に収録されたクラシックシリーズ。確認日",
    covered: "収録済み", missing: "未収録", estimate: "残りの推定巻数", none: "なし",
    partial: "一部のみ収録", announced: "刊行予定", books: "各巻の収録号", pages: "ページ",
    method: "集計対象と巻数の推定方法", guide: "マーベル作品の読書ガイド（Panini）", plan: "2026年の刊行計画（Panini）",
    scope: "取得済みの米国版カタログをもとに、全編収録の号をシリーズの巻ごとに1回だけ数えます。独立した年刊号や特別号は別に表示します。Paniniの上製本は400ページ以上、全集・オムニバスなどは240ページ以上が対象です。抜粋は集計外です。",
    calculation: "「刊行待ち」はまだ収録が確認できていない物語があることを示します。複数の巻で1号がそろう場合もあります。Marvel Team-UpはMarvel Gold版で集計します。「帰郷」までの推定は下部にあります。"
  },
  zh: {
    tab: "大型合订本", title: "蜘蛛侠大型合订本", language: "本栏语言",
    intro: "Panini 西班牙版合订本中的经典系列。核对日期",
    covered: "已收录", missing: "未收录", estimate: "预计还需册数", none: "无",
    partial: "仅节选", announced: "已公布", books: "每册收录的期号", pages: "页",
    method: "统计范围与估算方法", guide: "漫威漫画阅读指南（Panini）", plan: "2026 年出版计划（Panini）",
    scope: "根据现有美国原刊目录，每卷中完整收录的期号只计一次。独立发行的年刊和特刊单列。Panini 精装本须至少 400 页，全集、综合卷和完整合集须至少 240 页。节选不计入总数。",
    calculation: "“待出版”表示仍有故事尚未收录。分散在多册中的故事也可以凑齐一期。Marvel Team-Up 按其 Marvel Gold 系列统计。《归家》之前的估算在本栏末尾。"
  }
};

const annualReprintLabels = {
  es: ["Reimpresiones", "Reimpresión. Aquí se publica el material original.", "El anual abrevia la historia original.", "Portada y página de créditos del anual", "Falta en este tomo"],
  en: ["Reprints", "Reprint. This book collects the original material.", "The annual abridges the original story.", "Annual cover and credits page", "Missing from this book"],
  pt: ["Reimpressões", "Reimpressão. Este volume reúne o material original.", "O anual abrevia a história original.", "Capa e página de créditos do anual", "Falta neste volume"],
  fr: ["Réimpressions", "Réimpression. Ce tome contient le matériel original.", "L’annuel abrège le récit original.", "Couverture et page de crédits de l’annuel", "Absent de ce tome"],
  it: ["Ristampe", "Ristampa. Questo volume raccoglie il materiale originale.", "L’annual abbrevia la storia originale.", "Copertina e pagina dei crediti dell’annual", "Manca in questo volume"],
  de: ["Nachdrucke", "Nachdruck. Dieser Band enthält das Originalmaterial.", "Das Jahrbuch kürzt die Originalgeschichte.", "Cover und Impressumsseite des Jahrbuchs", "Fehlt in diesem Band"],
  ru: ["Переиздания", "Переиздание. В этом томе собраны оригинальные материалы.", "В ежегоднике оригинальная история сокращена.", "Обложка и страница с выходными данными ежегодника", "В этом томе отсутствует"],
  ja: ["再録号", "再録号。本巻には元の作品が収録されています。", "年刊号は元の物語を短縮しています。", "年刊号の表紙とクレジットページ", "本巻未収録"],
  zh: ["重印期号", "重印期号。本册收录原始内容。", "年刊采用原故事的删节版。", "年刊封面和制作人员页", "本册未收录"]
};

const collectedOwnershipLabels = {
  es: ["En mi colección", "Pendientes en tomos grandes", "Mis ediciones sin números USA vinculados"],
  en: ["In my collection", "Missing from oversized collections", "My editions without linked US issues"],
  pt: ["Na minha coleção", "Pendentes em volumes grandes", "Minhas edições sem números dos EUA vinculados"],
  fr: ["Dans ma collection", "En attente en intégrale", "Mes éditions sans numéros américains associés"],
  it: ["Nella mia collezione", "In attesa di un volume integrale", "Le mie edizioni senza numeri USA associati"],
  de: ["In meiner Sammlung", "Fehlt in Großbänden", "Meine Ausgaben ohne zugeordnete US-Hefte"],
  ru: ["В моей коллекции", "Не хватает в больших сборниках", "Мои издания без привязки к выпускам США"],
  ja: ["所蔵済み", "大型総集編で未収録", "米国版の収録号が未登録の所蔵本"],
  zh: ["个人收藏", "大型合订本待收录", "尚未关联美国原刊的个人藏书"]
};

const collectedLabels = {
  es: ["Mostrar", "Cabeceras principales", "Con tomos", "Todas las series", "Buscar en todas las series", "Otras series y especiales", "Sin resultados", "Sin tomos verificados", "Tapa no disponible", "Cobertura al", "Mostrando la última cobertura disponible.", "Continuación editorial", "Fuente", "Los tomos nuevos se incorporan con la revisión semanal de Panini cuando la ficha identifica el contenido USA."],
  en: ["Show", "Main titles", "With collections", "All series", "Search all series", "Other series and specials", "No matches", "No verified collections", "Cover unavailable", "Coverage as of", "Showing the latest available coverage.", "Publication sequence", "Source", "New collections appear after the weekly Panini review when the listing identifies their US contents."],
  pt: ["Mostrar", "Títulos principais", "Com coletâneas", "Todas as séries", "Buscar em todas as séries", "Outras séries e especiais", "Sem resultados", "Sem coletâneas verificadas", "Capa indisponível", "Cobertura em", "Mostrando a cobertura mais recente disponível.", "Continuação editorial", "Fonte", "Novas coletâneas aparecem após a revisão semanal da Panini quando a ficha identifica o conteúdo dos EUA."],
  fr: ["Afficher", "Titres principaux", "Avec intégrales", "Toutes les séries", "Rechercher dans toutes les séries", "Autres séries et hors-séries", "Aucun résultat", "Aucune intégrale vérifiée", "Couverture indisponible", "Couverture au", "Derniers relevés disponibles.", "Suite éditoriale", "Source", "Les nouvelles intégrales apparaissent après la vérification hebdomadaire de Panini lorsque la fiche indique leur contenu américain."],
  it: ["Mostra", "Testate principali", "Con raccolte", "Tutte le serie", "Cerca in tutte le serie", "Altre serie e speciali", "Nessun risultato", "Nessuna raccolta verificata", "Copertina non disponibile", "Copertura al", "Visualizzazione degli ultimi dati disponibili.", "Successione editoriale", "Fonte", "Le nuove raccolte vengono aggiunte dopo il controllo settimanale di Panini se la scheda identifica i numeri USA inclusi."],
  de: ["Anzeigen", "Hauptreihen", "Mit Sammelbänden", "Alle Reihen", "Alle Reihen durchsuchen", "Weitere Reihen und Sonderhefte", "Keine Treffer", "Keine bestätigten Sammelbände", "Kein Cover verfügbar", "Stand", "Zuletzt verfügbare Daten.", "Veröffentlichungsfolge", "Quelle", "Neue Sammelbände erscheinen nach der wöchentlichen Panini-Prüfung, wenn die enthaltenen US-Ausgaben angegeben sind."],
  ru: ["Показать", "Основные серии", "Со сборниками", "Все серии", "Поиск по всем сериям", "Другие серии и спецвыпуски", "Ничего не найдено", "Подтверждённых сборников нет", "Обложка недоступна", "Данные на", "Показаны последние доступные данные.", "Порядок публикации", "Источник", "Новые сборники добавляются после еженедельной проверки Panini, если в карточке указаны американские выпуски."],
  ja: ["表示", "主要シリーズ", "総集編あり", "すべてのシリーズ", "全シリーズを検索", "その他のシリーズと特別号", "該当なし", "確認済み総集編なし", "表紙画像なし", "集計日", "最新の取得済みデータを表示しています。", "刊行の流れ", "出典", "Paniniの週次確認で米国版の収録号を特定できた総集編を追加します。"],
  zh: ["显示", "主要系列", "有合订本", "全部系列", "搜索全部系列", "其他系列与特刊", "没有结果", "暂无已核实合订本", "封面暂缺", "统计日期", "正在显示最近可用的数据。", "出版顺序", "来源", "每周核对 Panini 书目，若书目注明所收录的美国原刊，即可加入对应合订本。"]
};

const cloneSagaTitles = {
  es: "Saga del Clon (reemplazos de 1995)", en: "Clone Saga (1995 replacement titles)",
  pt: "Saga do Clone (títulos de substituição de 1995)", fr: "Saga du Clone (titres de remplacement de 1995)",
  it: "Saga del Clone (testate sostitutive del 1995)", de: "Klon-Saga (Ersatztitel von 1995)",
  ru: "Сага о клонах (заменившие серии 1995 года)", ja: "クローン・サーガ（1995年の代替シリーズ）",
  zh: "克隆传奇（1995 年的替代连载）"
};

const cloneGuideLabels = {
  es: ["Saga del Clon", "Propuesta independiente para 1994–1996. Reúne la trama principal y algunos cruces. The Lost Years va como prólogo.", "Tomo estimado", "Números por serie", "Orden de lectura", "números USA", "sin tomo completo verificado", "anunciados", "Ediciones de referencia"],
  en: ["Clone Saga", "An independent proposal for 1994–1996, covering the main story and selected tie-ins. Read The Lost Years as a prologue.", "Estimated volume", "Issues by series", "Reading order", "US issues", "without a verified complete reprint", "announced", "Reference editions"],
  pt: ["Saga do Clone", "Proposta independente para 1994–1996, com a trama principal e alguns cruzamentos. The Lost Years abre a leitura como prólogo.", "Volume estimado", "Edições por série", "Ordem de leitura", "edições dos EUA", "sem reedição integral verificada", "anunciadas", "Edições de referência"],
  fr: ["Saga du Clone", "Proposition indépendante pour 1994–1996, avec l’histoire principale et quelques épisodes liés. The Lost Years se lit en prologue.", "Tome estimé", "Numéros par série", "Ordre de lecture", "numéros américains", "sans réédition intégrale vérifiée", "annoncés", "Éditions de référence"],
  it: ["Saga del Clone", "Proposta indipendente per il 1994–1996, con la trama principale e alcuni incroci. The Lost Years si legge come prologo.", "Volume stimato", "Numeri per serie", "Ordine di lettura", "numeri USA", "senza ristampa integrale verificata", "annunciati", "Edizioni di riferimento"],
  de: ["Klon-Saga", "Eigenständiger Vorschlag für 1994–1996 mit der Haupthandlung und ausgewählten Begleitheften. The Lost Years dient als Prolog.", "Geschätzter Band", "Ausgaben nach Reihe", "Lesereihenfolge", "US-Ausgaben", "ohne bestätigten vollständigen Nachdruck", "angekündigt", "Referenzausgaben"],
  ru: ["Сага о клонах", "Самостоятельный вариант для 1994–1996 годов. Включены основной сюжет и некоторые связанные выпуски. The Lost Years читается как пролог.", "Предполагаемый том", "Выпуски по сериям", "Порядок чтения", "выпусков США", "без подтверждённой полной перепечатки", "анонсировано", "Издания для справки"],
  ja: ["クローン・サーガ", "1994〜1996年の本編と一部の関連号をまとめる独自案です。The Lost Yearsはプロローグとして読みます。", "推定巻", "シリーズ別の収録号", "読む順番", "米国版", "全編収録の確認なし", "刊行予定", "参考にした刊行版"],
  zh: ["克隆传奇", "针对 1994–1996 年的独立合编方案，涵盖主线和部分联动。先读 The Lost Years 作为序章。", "预计卷", "各系列期号", "阅读顺序", "期美国原刊", "期未核实有完整收录", "期已公布", "参考版本"]
};

const collectedAlternativeLabels = {
  es: "También en", en: "Also in", pt: "Também em", fr: "Également dans", it: "Anche in",
  de: "Auch in", ru: "Также в", ja: "別の収録巻", zh: "也收录于"
};

const readingPlanLabels = {
  es: ["Orden de lectura completo", "En este tomo estimado", "Ya publicado en", "Repartido entre tomos"],
  en: ["Full reading order", "In this estimated volume", "Already published in", "Split across volumes"],
  pt: ["Ordem de leitura completa", "Neste volume estimado", "Já publicado em", "Dividido entre volumes"],
  fr: ["Ordre de lecture complet", "Dans ce tome estimé", "Déjà publié dans", "Réparti entre plusieurs tomes"],
  it: ["Ordine di lettura completo", "In questo volume stimato", "Già pubblicato in", "Suddiviso tra più volumi"],
  de: ["Vollständige Lesereihenfolge", "In diesem geschätzten Band", "Bereits erschienen in", "Auf mehrere Bände verteilt"],
  ru: ["Полный порядок чтения", "В этом предполагаемом томе", "Уже опубликовано в", "Распределено по томам"],
  ja: ["全体の読む順番", "この推定巻に収録", "収録済みの巻", "複数の巻に分けて収録"],
  zh: ["完整阅读顺序", "拟收入本卷", "已收录于", "分卷收录"]
};

const annualFilterLabels = {
  es: "Anuales", en: "Annuals", pt: "Anuais", fr: "Annuels", it: "Annuali",
  de: "Jahrbücher", ru: "Ежегодники", ja: "年刊号", zh: "年刊"
};

const collectedLeadLabels = {
  es: ["Cruces y elencos compartidos", "Protagonista por identificar"],
  en: ["Crossovers and ensemble casts", "Lead character to be identified"],
  pt: ["Crossovers e elencos compartilhados", "Protagonista a identificar"],
  fr: ["Crossovers et récits choraux", "Personnage principal à identifier"],
  it: ["Crossover e storie corali", "Protagonista da identificare"],
  de: ["Crossover und Geschichten mit mehreren Hauptfiguren", "Hauptfigur noch zu bestimmen"],
  ru: ["Кроссоверы и истории с несколькими главными героями", "Главный герой пока не определён"],
  ja: ["クロスオーバー・群像劇", "主人公を確認中"],
  zh: ["跨界联动与群像故事", "主角待确认"]
};

// These volumes share a title or a mantle with other characters.
const collectedLeadVolumes = new Map([
  ["spider-girl-2", "Araña (Anya Corazon)"],
  ["spider-girl-3", "Spider-Girl (Maka Akana)"],
  ["spider-woman-2", "Spider-Woman (Julia Carpenter)"],
  ["spider-woman-3", "Spider-Woman (Mattie Franklin)"],
  ["scarlet-spider-2", "Scarlet Spider (Kaine Parker)"],
  ["venom-1", "Venom (Patricia Robertson)"],
  ["venom-2", "Agent Venom (Flash Thompson)"],
  ["venom-5", "ensemble"],
  ["venom-6", "Mary Jane Watson"],
  ["web-of-venom-1", "Comeback (Fred Myers)"]
]);

// Check named leads and shared casts before using the broad Spider-Man or Venom titles.
const collectedLeadRules = [
  ["Black Cat (Felicia Hardy)", /^(?:(?:giant-size |amazing spider-man presents: |felicia hardy: the )?black cat\b|marvel's spider-man: the black cat strikes\b)/i],
  ["Silk (Cindy Moon)", /^silk\b/i],
  ["Araña (Anya Corazon)", /^(?:araña\b|spider-island: the amazing spider-girl\b)/i],
  ["Spider-Girl (Mayday Parker)", /^spider-girl(?:: the end!| battlebook:)/i],
  ["Spider-Gwen (Gwen Stacy)", /^(?:giant-size )?spider-gwen\b/i],
  ["Spider-Woman (Jessica Drew)", /^(?:(?:giant-size |astonishing tales: |spider-island: )?spider-woman\b|santa's world: the origin of spider-woman\b)(?![,s])/i],
  ["Scarlet Spider (Ben Reilly)", /^(?:ben reilly\b|spider-man: (?:the lost years|redemption)\b)/i],
  ["Spider-Man 2099 (Miguel O'Hara)", /^(?:miguel o'hara\b|(?:symbiote )?spider-man 2099\b(?! meets)|timestorm 2009\/2099: spider-man\b)/i],
  ["Spider-Man (Miles Morales)", /^(?:(?:astonishing )?miles morales\b|absolute carnage: miles morales\b|ultimate spider-man: incursion\b)/i],
  ["Spider-Man India (Pavitr Prabhakar)", /^spider-man: india\b/i],
  ["Spider-Man Noir", /^spider-(?:man noir|noir)\b/i],
  ["Spider-Punk (Hobie Brown)", /^spider-punk\b/i],
  ["Spider-Ham (Peter Porker)", /^(?:spider-ham\b|marvel tails starring peter porker\b|peter porker\b|ultimate civil war: spider-ham\b)/i],
  ["Spider-Boy (Bailey Briggs)", /^spider-boy\b(?! team-up)/i],
  ["Spider-Monkey", /^marvel apes: amazing spider-monkey\b/i],
  ["Spider-Bot", /^spider-bot\b/i],
  ["Nightcrawler (Kurt Wagner)", /^uncanny spider-man\b/i],
  ["Mary Jane Watson", /^(?:spider-man loves mary jane|all-new venom)\b/i],
  ["Doctor Octopus (Otto Octavius)", /^(?:(?:inhumanity: )?superior spider-man\b|spider-man\/doctor octopus: year one\b)/i],
  ["Yu Onomae", /^spider-man: fake red\b/i],
  ["Goofy", /^marvel & disney:.*goofy became spider-man\b/i],
  ["Silver Sable", /^(?:silver sable\b|venom war: lethal protectors\b)/i],
  ["Jackpot", /^amazing spider-man presents: jackpot\b/i],
  ["Anti-Venom (Eddie Brock)", /^amazing spider-man presents: anti-venom\b/i],
  ["Agent Venom (Flash Thompson)", /^venom: space knight\b/i],
  ["Carnage", /^(?:(?:axis: |absolute |superior |venom war: |web of |ruins of ravencroft: |what if\.\.\.\? dark: )?carnage\b(?! vs\.|:\s*(?:avengers|captain marvel|immortal hulk|lethal protectors|miles morales|scream|separation anxiety|symbiote|weapon plus))|web of venom: carnage born\b)/i],
  ["Carnage (Eddie Brock)", /^eddie brock: carnage\b/i],
  ["Scream", /^(?:scream:|(?:absolute|extreme) carnage: scream\b|web of venom: funeral pyre\b)/i],
  ["Black Widow (Natasha Romanoff)", /^venom war: venomous\b/i],
  ["Captain Marvel (Carol Danvers)", /^absolute carnage: captain marvel\b/i],
  ["Hulk (Bruce Banner)", /^absolute carnage: immortal hulk\b/i],
  ["Shang-Chi", /^spider-island: deadly hands of kung fu\b/i],
  ["Jeff the Land Shark", /^venom war: it's jeff\b/i],
  ["Kid Venom", /^kid venom\b/i],
  ["Comeback (Fred Myers)", /^amazing venom\b/i],
  ["Toxin", /^extreme carnage: toxin\b/i],
  ["Agony", /^extreme carnage: agony\b/i],
  ["Lasher", /^extreme carnage: lasher\b/i],
  ["Phage", /^extreme carnage: phage\b/i],
  ["Riot", /^extreme carnage: riot\b/i],
  ["Misery (Liz Allan)", /^cult of carnage: misery\b/i],
  ["Wraith", /^web of venom: wraith\b/i],
  ["Dylan Brock", /^web of venom: the good son\b/i],
  ["Venom (Mac Gargan)", /^dark reign: the sinister spider-man\b/i],
  ["ensemble", /^(?:spider-(?:force|geddon|girls|island|society|verse|women)\b|(?:edge of |web of )spider-(?:geddon|verse)\b|marvel's voices: spider-verse\b|web warriors\b)/i],
  ["ensemble", /^(?:(?:absolute|extreme|minimum) carnage\b|(?:cult of carnage|web of venom):|venom war\b|amazing spider-man presents: american son\b|amazing spider-man: renew your vows\b|spider-man: (?:enter the spider-verse|maximum clonage|octopus girl|the clone saga)\b)/i],
  ["ensemble", /^(?:(?:marvel age spider-man|spider-boy|spider-man) team-up\b|generations:|(?:peter parker & miles morales: )?spider-men\b|spectacular spider-men\b|ultimate marvel team up\b)/i],
  ["ensemble", /(?:spider-man|venom|carnage|black cat)\s*(?:\/| vs\.? )|(?:\/|&| and | vs\.? )\s*(?:spider-man|silk|spider-woman|black cat|venom|carnage|spider-boy)\b|spider-man (?:&|and|,|versus)\s|spider-man 2099 meets spider-man/i],
  ["Venom", /^(?:venom\b|marvel megamorphs: venom\b|what if\.\.\.\? (?:dark: )?venom\b|queen in black: venom unchained\b)/i],
  ["Spider-Man (Peter Parker)", /\b(?:spider-man|spiderman)\b|^(?:amazing fantasy|webspinners):?/i]
];

function isMainAmazing(id) {
  return /^amazing(?:-\d+)?$/.test(id);
}

function showsSeriesEstimate(run) {
  const [first, last = first] = run.years.split("–").map(Number);
  return !run.annual && (["team", "web"].includes(run.id) || (first > 2001 && (last < 2014 || first > 2015) && !isMainAmazing(run.id)));
}

function collectedLead(run, lang) {
  const [shared, unknown] = collectedLeadLabels[lang];
  const title = run.title.replace(/ \(Vol\. \d+\)$/i, "");
  const lead = collectedLeadVolumes.get(run.id) ?? collectedLeadRules.find(([, rule]) => rule.test(title))?.[0];
  if (lead === "ensemble") return ["ensemble", shared, 1];
  if (!lead) return ["unidentified", unknown, 2];
  const id = lead.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
  return [id, lead, 0];
}

function collectedUi(lang) {
  const [filter, main, coveredOnly, all, search, other, empty, noBooks, noCover, asOf, unavailable, reading, source, weekly] = collectedLabels[lang];
  return { lang, filter, main, coveredOnly, all, search, other, empty, noBooks, noCover, asOf, unavailable, reading, source, weekly };
}

function expandCollectedRanges(ranges) {
  if (!ranges) return [];
  return ranges.split(",").flatMap((range) => {
    const [first, last = first] = range.split(/(?<=\d)-/).map(Number);
    return Array.from({ length: last - first + 1 }, (_, offset) => first + offset);
  });
}

function groupCollectedRanges(numbers) {
  const ranges = [];
  for (const number of numbers) {
    const previous = ranges.at(-1);
    if (previous && previous[1] >= 0 && previous[1] === number - 1) previous[1] = number;
    else ranges.push([number, number]);
  }
  return ranges;
}

function formatCollectedRanges(numbers) {
  return groupCollectedRanges(numbers)
    .map(([first, last]) => first === last ? `#${first}` : `#${first}–${last}`).join(", ");
}

function collectedOwnershipRanges(issues) {
  const unique = [...new Map(issues.map((issue) => [issue.label, issue])).values()];
  const numbers = unique.filter((issue) => issue.number !== null).map((issue) => issue.number).sort((a, b) => a - b);
  const ranges = groupCollectedRanges(numbers).map(([first, last]) => ({
    issue: first, last, text: first === last ? `#${first}` : `#${first}–${last}`
  }));
  for (const { label, number } of unique) {
    if (number !== null) continue;
    const parsed = Number.parseInt(label, 10);
    ranges.push({ issue: Number.isNaN(parsed) ? Infinity : parsed + 0.5, text: `#${label}` });
  }
  return ranges.sort((a, b) => a.issue - b.issue);
}

function summarizeCollectedRun(run, books, asOf) {
  const complete = new Set();
  const planned = new Set();
  const excerpts = new Set();
  const records = books.flatMap((book) => {
    const issues = expandCollectedRanges(book.issues[run.id]);
    const partial = expandCollectedRanges(book.partial?.[run.id]);
    if (!issues.length && !partial.length) return [];
    const announced = Boolean(book.date && book.date > asOf);
    const inTeamUp = isTeamUpRun(run.id);
    const primary = inTeamUp ? isTeamUpCollection(book) : book.primaryFor === run.id;
    const reference = book.readingReference || (inTeamUp && !primary);
    const onlyEdition = book.onlyEditionFor === run.id;
    const fullIssues = announced ? planned : complete;
    if (!reference) issues.forEach((number) => fullIssues.add(number));
    if (!announced) partial.forEach((number) => excerpts.add(number));
    return [{ ...book, issues, partial, announced, primary, reference, onlyEdition,
      storyParts: book.storyParts?.[run.id] || {}, joint: [] }];
  });
  const storyTitles = collectedStoryTitles[run.id] || {};
  for (const [number, titles] of Object.entries(storyTitles)) {
    const issue = Number(number);
    if (complete.has(issue)) continue;
    const contributors = records.filter((book) => !book.announced && !book.reference && book.storyParts[issue])
      .sort((left, right) => right.storyParts[issue].length - left.storyParts[issue].length);
    const parts = new Set(contributors.flatMap((book) => book.storyParts[issue]));
    if (!titles.every((_, index) => parts.has(index))) continue;
    complete.add(issue);
    for (const book of contributors) {
      const remaining = book.storyParts[issue].filter((index) => parts.has(index));
      if (!remaining.length) continue;
      book.joint.push(issue);
      remaining.forEach((index) => parts.delete(index));
    }
  }
  const regular = run.numbers || Array.from({ length: run.total }, (_, index) => index + 1);
  const covered = regular.filter((number) => complete.has(number));
  const missing = regular.filter((number) => !complete.has(number));
  const partial = missing.filter((number) => excerpts.has(number));
  const announced = missing.filter((number) => planned.has(number));
  const estimate = [...collectedIssuesPerBook].reverse()
    .map((perBook) => Math.ceil((missing.length - announced.length) / perBook));
  return { covered, missing, partial, announced, estimate, records };
}

function collectedBookSegments(records, missing, projected = new Set()) {
  const byIssue = new Map(missing.map((issue) => [issue, [{ book: null, partial: false, rank: 4, span: 0 }]]));
  for (const [index, book] of records.entries()) {
    for (const [numbers, partial] of [[book.issues, false], [book.partial, true]]) {
      const rank = partial ? 7 + Number(book.announced)
        : book.primary ? -2 + Number(book.announced)
          : book.readingReference ? 3
            : (book.reference ? 5 : 2 * Number(book.announced)) + Number(book.line !== "Marvel Héroes");
      const sorted = [...new Set(numbers)].sort((left, right) => left - right);
      for (const [first, last] of groupCollectedRanges(sorted)) {
        for (let issue = first; issue <= last; issue += 1) {
          const candidates = byIssue.get(issue) || [];
          candidates.push({ index, book, partial, rank, span: last - first + 1 });
          byIssue.set(issue, candidates);
        }
      }
    }
  }

  const segments = [];
  for (const [issue, candidates] of [...byIssue].sort(([left], [right]) => left - right)) {
    // Prefer published full issues and keep the longest contiguous span on the main card.
    candidates.sort((left, right) => left.rank - right.rank || right.span - left.span);
    const [{ book, partial }, ...other] = candidates;
    const proposed = !book && projected.has(issue);
    const hasExcerpts = !book && !proposed && other.some((item) => item.partial);
    const joint = Boolean(book?.joint?.includes(issue));
    let segment = segments.at(-1);
    if (segment?.book !== book || segment.partial !== partial || segment.hasExcerpts !== hasExcerpts
        || segment.proposed !== proposed || segment.joint !== joint || segment.issues.at(-1) !== issue - 1) {
      segment = { book, partial, hasExcerpts, proposed, joint, issues: [], alternatives: new Map() };
      segments.push(segment);
    }
    segment.issues.push(issue);
    for (const candidate of other.filter((item) => item.book && item.book !== book && !book?.onlyEdition)) {
      const key = `${candidate.index}:${candidate.partial}`;
      const alternative = segment.alternatives.get(key) || { ...candidate, issues: [] };
      alternative.issues.push(issue);
      segment.alternatives.set(key, alternative);
    }
  }
  return segments;
}

function renderReadingIndex(routes, lang, format, open) {
  const [title, classic, , flashbacks] = gapIndexLabels[lang];
  const volumeLabel = cloneGuideLabels[lang][2];
  const names = gapVolumeNames[lang].split("|");
  const tracks = [
    ["Spider-Man Team-Up (1995)", ["teamUp"]], ["Marvel Team-Up (1997)", ["teamUp2"]],
    ["The Sensational Spider-Man (1996)", ["sensational", "sensationalAnnual"]]
  ];
  const routeList = (entries) => `<ul>${entries.map(([readingId, number, text]) =>
    `<li><button type="button" class="collected-jump" data-reading-jump="${readingId}">${volumeLabel} ${number} · ${escapeHtml(names[number - 1])}</button> ${text}</li>`).join("")}</ul>`;
  const bySeries = tracks.map(([name, keys]) => {
    const entries = routes.flatMap(([readingId, number, ranges]) => {
      const parts = keys.flatMap((key) => ranges.has(key) ? [`${key === "sensationalAnnual" ? '<span lang="en">Annual</span> ' : ""}${format(ranges.get(key))}`] : []);
      return parts.length ? [[readingId, number, parts.join(" + ")]] : [];
    });
    return `<h4 lang="en">${name}</h4>${routeList(entries)}`;
  }).join("");
  const specials = routes.flatMap(([readingId, number, ranges]) => {
    const names = [...ranges].filter(([, numbers]) => numbers.includes(-1)).map(([key]) => `${gapSeries[key][1]} #-1`);
    return names.length ? [[readingId, number, `<span lang="en">${escapeHtml(names.join(", "))}</span>`]] : [];
  });
  return `<details class="collected-method collected-reading-index" ${open ? "open" : ""}><summary>${title}</summary>
    <p><button type="button" class="collected-jump" data-reading-jump="team-5">${classic} #91–150</button></p>
    ${bySeries}<h4>${flashbacks}</h4>${routeList(specials)}</details>`;
}

function renderTeamUpEstimates(books, asOf, lang, notes, open) {
  const [, title, description, , ...names] = gapIndexLabels[lang];
  const copy = collectedCopy[lang];
  const proposed = readingPlanLabels[lang][1];
  const state = ([first, last]) => {
    const annual = last === undefined;
    const id = annual ? teamAnnual : "team";
    const name = annual ? "Marvel Team-Up Annual" : "Marvel Team-Up";
    const numbers = Array.from({ length: (last ?? first) - first + 1 }, (_, offset) => first + offset);
    const result = summarizeCollectedRun({ id, numbers }, books, asOf);
    const unannounced = result.missing.filter((issue) => !result.announced.includes(issue));
    const labels = [[proposed, unannounced], [copy.announced, result.announced], [copy.covered, result.covered]]
      .filter(([, issues]) => issues.length)
      .map(([label, issues]) => `<small class="collected-order-source">${label} · ${formatCollectedRanges(issues)}</small>`).join("");
    return { pending: unannounced.length, markup: `<li><span lang="en">${name}</span> ${formatCollectedRanges(numbers)}${labels}</li>` };
  };
  const estimates = teamUpEstimates.map(({ order }, index) => {
    const number = index + 5;
    const id = `team-${number}`;
    const issues = order.map(state);
    return { pending: issues.some((entry) => entry.pending), markup: `<details class="collected-team-volume collected-method" data-reading-volume="${id}" ${open.has(id) ? "open" : ""}>
      <summary><span><span lang="en">Marvel Team-Up ${number}</span> · ${names[index]}</span></summary>
      <div class="collected-clone-body"><p class="collected-volume-note">${notes[index + 16]}</p><ol>${issues.map((entry) => entry.markup).join("")}</ol></div></details>` };
  });
  return `<section class="collected-reading-phase collected-team-estimates"><h4>${title}</h4><p>${description}</p>
    <p class="muted">${gapGuideLabels[lang][8]} <strong>${estimates.filter((entry) => entry.pending).length}</strong></p>
    ${estimates.map((entry) => entry.markup).join("")}</section>`;
}

function renderReadingPlan(panel, books, asOf, lang, mode) {
  const [cloneTitle, cloneDescription, volumeLabel, , , totalLabel, missingLabel, announcedLabel, sourcesLabel] = cloneGuideLabels[lang];
  const [, description, before, clone, after, relaunch, parallel, boundary, blocks, toCollect, accounted] = gapGuideLabels[lang];
  const [reading, proposedLabel, publishedLabel, splitLabel] = readingPlanLabels[lang];
  const cloneOnly = mode === "clone";
  const heading = cloneOnly ? "h4" : "h5";
  const phases = cloneOnly ? { clone: gapPhases.clone } : gapPhases;
  const volumeNames = gapVolumeNames[lang].split("|");
  const notes = gapBookNotes[lang].split("|");
  const routes = [];
  const phaseTitles = { before, clone, after, relaunch, parallel };
  const open = new Set([...panel.querySelectorAll("details[data-reading-volume][open]")].map((volume) => volume.dataset.readingVolume));
  let remainingVolumes = 0;
  let volumeNumber = 0;
  let missingIssues = 0;
  let missingAnnuals = 0;
  const readingRanges = (numbers) => formatCollectedRanges(numbers).replace(/#(?=(?:19|20)\d{2}\b)/g, "");
  const sections = Object.entries(phases).map(([phase, volumes]) => {
    const cards = volumes.map((volume, index) => {
      const bySeries = new Map();
      const chapters = volume.order.map(([key, first, last = first]) => {
        const issues = Array.from({ length: last - first + 1 }, (_, offset) => first + offset);
        bySeries.set(key, [...(bySeries.get(key) || []), ...issues]);
        return { key, issues };
      });
      const coverage = new Map();
      let total = 0;
      let missing = 0;
      let announced = 0;
      const ranges = [...bySeries].map(([key, numbers]) => {
        const [id, name] = gapSeries[key];
        const result = summarizeCollectedRun({ id, numbers: numbers.sort((left, right) => left - right) }, books, asOf);
        coverage.set(key, result);
        total += numbers.length;
        missing += result.missing.length;
        announced += result.announced.length;
        const pending = result.missing.filter((issue) => !result.announced.includes(issue));
        if (name.endsWith(" Annual")) missingAnnuals += pending.length;
        return pending.length ? `<li><strong lang="en">${name}</strong> ${readingRanges(pending)}</li>` : "";
      }).join("");
      const order = chapters.map(({ key, issues }) => {
        const result = coverage.get(key);
        const pending = issues.filter((issue) => result.missing.includes(issue) && !result.announced.includes(issue));
        const proposed = pending.length ? `<small class="collected-order-source collected-missing">${proposedLabel} · ${readingRanges(pending)}</small>` : "";
        const references = result.records.map((book) => {
          const contents = new Set([...book.issues, ...book.joint]);
          const overlap = issues.filter((issue) => contents.has(issue));
          if (!overlap.length) return "";
          const link = `<a href="${escapeUrl(book.source)}" lang="es" target="_blank" rel="noopener noreferrer">${escapeHtml(book.title)}</a>`;
          const state = book.announced ? collectedCopy[lang].announced
            : overlap.some((issue) => book.joint.includes(issue)) ? splitLabel : publishedLabel;
          return `<small class="collected-order-source">${state} ${link} · ${readingRanges(overlap)}</small>`;
        }).join("");
        return `<li><span lang="en">${gapSeries[key][1]}</span> ${readingRanges(issues)}${proposed}${references}</li>`;
      }).join("");
      const number = ++volumeNumber;
      const volumeId = `${phase}-${index + 1}`;
      routes.push([volumeId, number, bySeries]);
      if (missing > announced) {
        remainingVolumes += 1;
        missingIssues += missing - announced;
      }
      const name = cloneOnly ? volume.title : volumeNames[number - 1];
      return `<details class="collected-clone-volume collected-method" data-volume="${number}" data-reading-volume="${volumeId}" ${open.has(volumeId) ? "open" : ""}>
        <summary><span>${missing > announced ? `${volumeLabel} ${number}` : accounted} · <span lang="${cloneOnly ? "en" : lang}">${escapeHtml(name)}</span></span></summary>
        <div class="collected-clone-body">
          <p class="muted">${total} ${totalLabel} · ${missing} ${missingLabel} · ${announced} ${announcedLabel}</p>
          <p class="collected-volume-note">${notes[cloneOnly ? number + 1 : number - 1]}</p>
          <div class="collected-clone-lists">
            <div><${heading}>${toCollect}</${heading}>${ranges ? `<ul>${ranges}</ul>` : `<p>${accounted}</p>`}</div>
            <div><${heading}>${reading}</${heading}><ol>${order}</ol></div>
          </div>
        </div>
      </details>`;
    }).join("");
    return `<div class="collected-reading-phase" data-reading-phase="${phase}">${cloneOnly ? "" : `<h4>${phaseTitles[phase]}</h4>`}${cards}</div>`;
  }).join("");
  const sourceLink = ([name, url, sourceLang]) =>
    `<li><a href="${url}" lang="${sourceLang}" target="_blank" rel="noopener noreferrer">${name}</a></li>`;
  const sources = (cloneOnly ? cloneSagaSources : gapSources).map(sourceLink).join("");
  const start = cloneOnly ? "" : `<div class="collected-reading-phase"><h4>${boundary}</h4>
    <ul class="collected-method-sources">${gapBoundary.map(sourceLink).join("")}</ul></div>`;
  const index = cloneOnly ? "" : renderReadingIndex(routes, lang, readingRanges, Boolean(panel.querySelector(".collected-reading-index[open]")));
  const teamEstimates = cloneOnly ? "" : renderTeamUpEstimates(books, asOf, lang, notes, open);
  panel.innerHTML = `<h3 id="${panel.getAttribute("aria-labelledby")}">${cloneOnly ? cloneTitle : gapEstimateTitles[lang]}</h3>
    <p>${cloneOnly ? cloneDescription : description}</p>
    <p class="muted">${blocks}: <strong>${remainingVolumes}</strong>${cloneOnly ? "" : ` · ${missingIssues} ${totalLabel} ${missingLabel} · ${gapPendingAnnualsLabels[lang]} <strong>${missingAnnuals}</strong>`}</p>${index}${sections}${start}${teamEstimates}
    <details class="collected-method">
      <summary>${sourcesLabel}</summary><ul class="collected-method-sources">${sources}</ul>
    </details>`;
}

function collectedBookHeading(book, ui) {
  const source = escapeUrl(book.source);
  const cover = escapeUrl(book.cover || "");
  const heading = `<span class="collected-cover">${cover ? `<img src="${cover}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ""}
    <span lang="${ui.lang}" ${cover ? "hidden" : ""}>${ui.noCover}</span></span><span>${escapeHtml(book.title)}</span>`;
  const attributes = `class="collected-book-link" lang="${escapeHtml(book.lang ?? "es")}"`;
  return source ? `<a ${attributes} href="${source}" target="_blank" rel="noopener noreferrer">${heading}</a>`
    : `<span ${attributes}>${heading}</span>`;
}

function renderCollectedRun(run, result, copy, date, open, booksOpen, ui = collectedUi("es"), ownedBooks = []) {
  const metric = (kind, label, value, style = "") =>
    `<span class="collected-metric" data-metric="${kind}"><strong class="${style}">${value}</strong><span>${label}</span></span>`;
  const range = (label, values, style = "") =>
    `<div><dt class="${style}">${label}</dt><dd>${formatCollectedRanges(values) || copy.none}</dd></div>`;
  const [min, max] = result.estimate;
  const [awaiting, otherBook, pendingTeamUp] = collectedAvailabilityLabels[ui.lang];
  const [reprintsLabel, originalMaterial, ...annualNotes] = annualReprintLabels[ui.lang];
  const [ownedLabel, editorialMissing] = collectedOwnershipLabels[ui.lang];
  const ownedComplete = new Map(ownedBooks.flatMap((book) => book.issues.map((issue) => [issue.label, issue])));
  const ownedExcerpts = ownedBooks.flatMap((book) => book.excerpts || []);
  const ownedIssues = new Map([...ownedExcerpts.filter((issue) => issue.complete).map((issue) => [issue.label, issue]), ...ownedComplete]);
  const ownedContent = new Set([...ownedIssues.keys(), ...ownedExcerpts.map((issue) => issue.label)]);
  const onlyEditions = new Set(result.records.filter((book) => book.onlyEdition).flatMap((book) => book.issues));
  const ownershipPriority = new Map();
  const publisherOrder = new Map([["panini", 0], ["clarin", 1], ["salvat", 2]]);
  const rankedOwnedBooks = ownedBooks.map((book) => {
    const publisher = (book.publisher || "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().split(" ")[0];
    const priority = publisherOrder.get(publisher) ?? publisherOrder.size;
    for (const { label } of book.issues) {
      ownershipPriority.set(label, Math.min(priority, ownershipPriority.get(label) ?? priority));
    }
    return { book, priority };
  });
  const missingLabel = ownedIssues.size ? editorialMissing : copy.missing;
  const isAmazingAnnual = run.id === amazingAnnual;
  const reprints = isAmazingAnnual ? result.missing.filter((issue) => Object.hasOwn(amazingAnnualReprints, issue)
    && !result.partial.includes(issue) && !result.announced.includes(issue)) : [];
  const missing = result.missing.filter((issue) => !reprints.includes(issue));
  const seen = new Set();
  function storyList(book, issues) {
    const entries = issues.filter((issue) => Object.hasOwn(book.storyParts, issue)).map((issue) => {
      const titles = book.storyParts[issue].map((index) => {
        const [title, lang] = collectedStoryTitles[run.id][issue][index];
        return `<span lang="${lang}">${escapeHtml(title)}</span>`;
      }).join(" · ");
      return `<li><strong>#${issue}</strong> ${titles}</li>`;
    }).join("");
    return entries ? `<ul class="collected-book-stories">${entries}</ul>` : "";
  }
  function bookRow({ book, partial, hasExcerpts, proposed, issues, alternatives, note = "", ownRange = "" }) {
    const otherEditions = [...alternatives.values()].map((item) => {
      const otherIssues = item.issues.filter((issue) => !item.book.joint.includes(issue));
      if (!otherIssues.length) return "";
      const state = [item.partial && copy.partial, item.book.announced && copy.announced,
        item.book.reference && !item.partial && !item.book.announced && otherBook].filter(Boolean);
      return `<li>${formatCollectedRanges(otherIssues)} · <a href="${escapeUrl(item.book.source)}" lang="es" target="_blank" rel="noopener noreferrer">${escapeHtml(item.book.title)}</a>${state.length ? ` (${state.join(" / ")})` : ""}${storyList(item.book, otherIssues)}</li>`;
    }).join("");
    const editionsList = otherEditions
      ? `<details class="collected-book-alternatives"><summary>${collectedAlternativeLabels[ui.lang]}</summary><ul>${otherEditions}</ul></details>`
      : "";
    if (!book) return `<li class="collected-book collected-book-missing">
      <span class="collected-cover collected-cover-missing" aria-hidden="true">?</span>
      <strong>${awaiting}</strong><span class="collected-book-range">${formatCollectedRanges(issues)}</span>
      ${proposed ? `<span class="collected-book-format">${pendingTeamUp}</span>` : ""}
      ${hasExcerpts ? `<span class="collected-book-format">${copy.partial}</span>` : ""}
      ${editionsList}
    </li>`;
    const edition = [
      book.publisher,
      book.line,
      book.format,
      book.announced && copy.announced,
      book.date && date(book.date),
      book.pages && `${book.pages} ${copy.pages}`
    ].filter(Boolean).join(" / ");
    const content = ownRange || [
      partial ? `${copy.partial} (${formatCollectedRanges(issues)})` : formatCollectedRanges(issues),
      !seen.has(book) && book.extras?.[run.id]
    ].filter(Boolean).join(" + ");
    seen.add(book);
    const secondSource = book.distributor
      ? ` / <a href="${escapeUrl(book.distributor)}" target="_blank" rel="noopener noreferrer">SD Distribuciones</a>` : "";
    const shortStories = isAmazingAnnual ? issues.flatMap((issue) => {
      const entry = amazingAnnualShortStories[issue];
      if (!entry || !book.joint.includes(issue) || !book.source.endsWith(entry[0])) return [];
      const [title, lang] = collectedStoryTitles[run.id][issue][entry[1]];
      return [`${annualNotes[2]} · <span lang="${lang}">${escapeHtml(title)}</span> (6 ${copy.pages})`];
    }) : [];
    return `<li class="collected-book">
      ${collectedBookHeading(book, ui)}
      ${ownRange ? `<span class="collected-book-owned collected-covered">${ownedLabel}</span>` : ""}
      <span class="collected-book-range">${escapeHtml(content)}</span>
      ${book.readingReference ? `<span class="collected-book-format">${otherBook}</span>` : ""}
      ${issues.some((issue) => book.joint.includes(issue)) ? `<span class="collected-book-format">${readingPlanLabels[ui.lang][3]}</span>` : ""}
      ${storyList(book, issues)}
      ${[note, ...shortStories].filter(Boolean).map((line) => `<span class="collected-book-format">${line}</span>`).join("")}
      <span class="collected-book-format">${escapeHtml(edition)}${secondSource}</span>
      ${editionsList}
    </li>`;
  }
  const pending = missing.filter((issue) => !result.announced.includes(issue));
  const projected = new Set(run.id === "team" && !result.records.some((book) => book.primary && book.issues.includes(91))
    ? pending.filter((issue) => issue >= 91 && issue <= 115) : []);
  const ownedSources = new Set(ownedBooks.map((book) => book.source));
  const gridRecords = result.records.filter((book) => !book.readingReference || !ownedSources.has(book.source))
    .map((book) => book.joint.length ? {
      ...book, issues: [...book.issues, ...book.joint], partial: book.partial.filter((issue) => !book.joint.includes(issue))
    } : book);
  const cards = collectedBookSegments(gridRecords, pending.filter((issue) => !ownedContent.has(String(issue))), projected).map((segment) => {
    const first = bookRow(segment);
    const companions = [...segment.alternatives.values()].map((item) => {
      const issues = item.issues.filter((issue) => item.book.joint.includes(issue));
      return issues.length ? bookRow({ ...item, issues, alternatives: new Map() }) : "";
    }).join("");
    return { issue: segment.issues[0], html: first + companions };
  });
  for (const issue of reprints) {
    for (const [id, contents, noteIndex] of amazingAnnualReprints[issue]) {
      const origin = "https://fichas.universomarvel.com/esp/";
      const book = {
        title: amazingAnnualReprintBooks[id], line: "Marvel Gold", source: `${origin}${id}.html`,
        cover: `${origin}portadas/${id}.jpg`, joint: [], storyParts: {}
      };
      const detail = contents ? `<span lang="en">${escapeHtml(contents)}</span>` : annualNotes[1];
      const note = `${contents ? `${originalMaterial} ` : ""}${noteIndex === 0 ? `${annualNotes[0]} ` : ""}${detail}`;
      cards.push({ issue, html: bookRow({ book, issues: [issue], alternatives: new Map(), note }) });
    }
  }
  for (const { book: { issues, excerpts = [], ...edition }, priority } of rankedOwnedBooks) {
    const book = { ...edition, joint: [], storyParts: {} };
    const visibleExcerpts = excerpts.filter(({ label }) => !ownedComplete.has(label));
    const visibleIssues = issues.filter(({ label, number }) => ownershipPriority.get(label) === priority && !onlyEditions.has(number));
    for (const { issue, last, text } of collectedOwnershipRanges([...visibleIssues, ...visibleExcerpts])) {
      const missingParts = visibleExcerpts.filter(({ number }) => number >= issue && number <= last);
      const byStory = new Map();
      for (const { number, missing } of missingParts) byStory.set(missing, [...(byStory.get(missing) || []), number]);
      const missingStories = [...byStory].map(([story, numbers]) => `${formatCollectedRanges(numbers)} ${escapeHtml(story)}`).join(" · ");
      const note = missingParts.length
        ? `${annualNotes[2]} <span lang="en">${missingStories}</span>`
        : "";
      cards.push({ issue, html: bookRow({ book, issues: [], alternatives: new Map(), ownRange: text, note }) });
    }
  }
  const bookList = cards.sort((left, right) => left.issue - right.issue).map((card) => card.html).join("");
  return `<details class="collected-run" data-collected-run="${run.id}" ${open ? "open" : ""}>
    <summary>
      <span class="collected-run-name"><span lang="en">${escapeHtml(run.title)}</span><small>${escapeHtml(run.years)}</small></span>
      <span class="collected-metrics">
        ${metric("covered", copy.covered, `${result.covered.length}/${run.total}`, "collected-covered")}
        ${metric("missing", missingLabel, missing.length, "collected-missing")}
        ${reprints.length ? metric("reprints", reprintsLabel, reprints.length) : ""}
        ${ownedIssues.size ? metric("owned", ownedLabel, ownedIssues.size, "collected-covered") : ""}
        ${showsSeriesEstimate(run) ? metric("estimate", copy.estimate, min === max ? min : `${min}–${max}`) : ""}
      </span>
    </summary>
    <div class="collected-run-body">
      <progress class="collected-progress" value="${result.covered.length}" max="${run.total}" aria-label="${copy.covered}"></progress>
      <dl class="collected-ranges">
        ${range(copy.covered, result.covered, "collected-covered")}
        ${range(missingLabel, missing, "collected-missing")}
        ${ownedIssues.size ? `<div><dt class="collected-covered">${ownedLabel}</dt><dd>${escapeHtml(collectedOwnershipRanges([...ownedIssues.values()]).map((entry) => entry.text).join(", "))}</dd></div>` : ""}
        ${reprints.length ? range(reprintsLabel, reprints) : ""}
        ${result.partial.length ? range(copy.partial, result.partial) : ""}
        ${result.announced.length ? range(copy.announced, result.announced) : ""}
      </dl>
      <details class="collected-booklist" ${booksOpen ? "open" : ""}>
        <summary>${copy.books}</summary>
        ${bookList ? `<ul class="collected-books">${bookList}</ul>` : `<p class="muted">${ui.noBooks}</p>`}
      </details>
    </div>
  </details>`;
}

function initCollectedSection() {
  const panel = document.getElementById("tomos-spiderman");
  const list = document.getElementById("collected-series");
  const select = document.getElementById("collected-language");
  const filter = document.getElementById("collected-filter");
  const search = document.getElementById("collected-search");
  const status = document.getElementById("collected-status");
  const cloneGuide = document.getElementById("collected-clone-guide");
  const gapGuide = document.getElementById("collected-gap-guide");
  const avengersGuide = document.getElementById("collected-avengers-guide");
  const storageKey = "spider-tracker-collected-language";
  select.value = localStorage.getItem(storageKey);
  if (!select.value) select.value = "es";
  const textIds = {
    "tab-collected": "tab",
    "collected-title": "title",
    "collected-language-label": "language",
    "collected-method-title": "method",
    "collected-method-scope": "scope",
    "collected-method-estimate": "calculation",
    "collected-guide": "guide",
    "collected-plan": "plan"
  };
  let snapshot = { runs: collectedRuns, books: collectedBooks, asOf: collectedAsOf, groups: [] };
  let signature = "";
  let unavailable = false;
  let loading = false;
  let gapSnapshot;
  let gapLanguage;
  let tabWasHidden = panel.hidden;
  const familyStates = new Map();

  const showStatus = () => {
    status.hidden = !unavailable;
    status.textContent = unavailable ? collectedUi(select.value).unavailable : "";
  };

  function render({ expandMatches = false } = {}) {
    const lang = select.value;
    const copy = collectedCopy[lang];
    const ui = collectedUi(lang);
    const date = (value) => new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value));
    panel.lang = select.selectedOptions[0].lang;
    document.getElementById("tab-collected").lang = panel.lang;
    for (const [id, key] of Object.entries(textIds)) document.getElementById(id).textContent = copy[key];
    document.getElementById("collected-intro").textContent = `${ui.asOf} ${date(snapshot.asOf)}.`;
    document.getElementById("collected-weekly").textContent = ui.weekly;
    document.getElementById("collected-filter-label").textContent = ui.filter;
    document.getElementById("collected-search-label").textContent = ui.search;
    const mode = filter.value || "all";
    const options = [["all", ui.all], ["main", ui.main], ["gap", gapGuideLabels[lang][0]], ["clone", cloneGuideLabels[lang][0]], ["annuals", annualFilterLabels[lang]], ["covered", ui.coveredOnly],
      ...snapshot.groups.map((group) => [group.id, group.filterTitle || group.title])];
    filter.innerHTML = options.map(([value, title]) => `<option value="${escapeHtml(value)}">${escapeHtml(title)}</option>`).join("");
    filter.value = mode;
    showStatus();

    const groups = new Map(snapshot.groups.map((group) => [group.id, group]));
    const leads = new Map(snapshot.runs.filter((run) => !groups.has(run.family))
      .map((run) => [run.id, collectedLead(run, lang)]));
    const membership = new Set(snapshot.books.flatMap((book) => [...Object.keys(book.issues), ...Object.keys(book.partial || {})]));
    const ownedBooks = snapshot.ownedBooks || {};
    const query = search.value.toLocaleLowerCase(lang).trim();
    const visibleFamilyStates = new Map([...list.querySelectorAll(".collected-family")]
      .map((family) => [family.dataset.collectedFamily, family.open]));
    if (!list.dataset.searching) {
      for (const [id, expanded] of visibleFamilyStates) familyStates.set(id, expanded);
    }
    list.dataset.searching = query ? "true" : "";
    cloneGuide.hidden = mode !== "clone" || Boolean(query);
    if (!cloneGuide.hidden) renderReadingPlan(cloneGuide, snapshot.books, snapshot.asOf, lang, mode);
    if (gapSnapshot !== snapshot || gapLanguage !== lang) {
      renderReadingPlan(gapGuide, snapshot.books, snapshot.asOf, lang, "gap");
      gapSnapshot = snapshot;
      gapLanguage = lang;
    }
    list.hidden = mode === "gap" && !query;
    const families = [...groups.keys()];
    const priority = (run) => families.includes(run.family) ? families.indexOf(run.family) : families.length;
    const visible = snapshot.runs.filter((run) => {
      if (query) {
        const path = groups.get(run.family)?.title || leads.get(run.id)[1];
        return `${run.title} ${path} ${run.years}`.toLocaleLowerCase(lang).includes(query);
      }
      if (mode === "clone") return run.cloneReplacement;
      if (mode === "annuals") return run.annual;
      if (mode === "covered") return membership.has(run.id) || Object.hasOwn(ownedBooks, run.id);
      if (mode === "all") return true;
      if (mode === "main") return !run.family || priority(run) < 6;
      return mode === run.family;
    }).sort((left, right) => {
      const leftPriority = priority(left);
      const rightPriority = priority(right);
      if (leftPriority !== rightPriority) return leftPriority - rightPriority;
      const byYear = Number.parseInt(left.years, 10) - Number.parseInt(right.years, 10);
      const editorialOrder = leftPriority < families.length ? left.order - right.order : 0;
      return byYear || editorialOrder || left.title.localeCompare(right.title, "en");
    });
    const open = new Set([...list.querySelectorAll(".collected-run[open]")].map((row) => row.dataset.collectedRun));
    const openBooks = new Set([...list.querySelectorAll(".collected-booklist[open]")].map((row) => row.closest(".collected-run").dataset.collectedRun));
    const sections = new Map();
    const otherSeries = new Map();
    for (const run of visible) {
      const family = mode === "clone" ? "clone" : groups.has(run.family) ? run.family : "other";
      const result = summarizeCollectedRun(run, snapshot.books, snapshot.asOf);
      const html = renderCollectedRun(run, result, copy, date, open.has(run.id), openBooks.has(run.id), ui, ownedBooks[run.id]);
      if (groups.size && family === "other") {
        const [id, title, rank] = leads.get(run.id);
        const section = otherSeries.get(id) || { id, title, rank, html: "" };
        section.html += html;
        otherSeries.set(id, section);
      } else {
        sections.set(family, (sections.get(family) || "") + html);
      }
    }
    const disclosure = (id, title, heading, classes, body) => {
      const expanded = query ? expandMatches || visibleFamilyStates.get(id) === true : familyStates.get(id) === true;
      return `<details class="${classes}" data-collected-family="${escapeHtml(id)}" ${expanded ? "open" : ""}>
        <summary><${heading}>${escapeHtml(title)}</${heading}></summary>${body}</details>`;
    };
    const familySections = [...sections].map(([id, html]) => {
      const family = groups.get(id);
      if (!groups.size) return html;
      const reading = family?.reading
        ? `<p class="collected-reading muted"><strong>${ui.reading}</strong> ${escapeHtml(family.reading)}
          ${family.source ? `<a href="${escapeUrl(family.source)}" target="_blank" rel="noopener noreferrer">${ui.source}</a>` : ""}</p>` : "";
      const title = id === "clone" ? cloneSagaTitles[lang] : family.title;
      return disclosure(id, title, "h3", "collected-family", reading + html);
    });
    if (otherSeries.size) {
      const characters = [...otherSeries.values()].sort((left, right) => left.rank - right.rank || left.title.localeCompare(right.title, lang))
        .map(({ id, title, html }) => disclosure(`character-${id}`, title, "h4", "collected-family collected-character", html)).join("");
      familySections.push(disclosure("other", ui.other, "h3", "collected-family", characters));
    }
    if (mode === "all" && !query && snapshot.unlinkedOwnedBooks?.length) {
      const books = snapshot.unlinkedOwnedBooks.map((book) => `<li class="collected-book">${collectedBookHeading(book, ui)}</li>`).join("");
      familySections.push(disclosure("unlinked-owned", collectedOwnershipLabels[lang][2], "h3", "collected-family",
        `<ul class="collected-books">${books}</ul>`));
    }
    list.innerHTML = familySections.join("") || `<p class="muted">${ui.empty}</p>`;
  }

  async function refresh() {
    if (panel.hidden || document.hidden || loading || list.contains(document.activeElement)
      || cloneGuide.contains(document.activeElement) || gapGuide.contains(document.activeElement)) return;
    loading = true;
    try {
      const next = await window.spiderLocalApi.api("/api/spider-collected");
      const updated = JSON.stringify(next);
      unavailable = false;
      if (updated !== signature) {
        snapshot = next;
        signature = updated;
        render();
      }
    } catch {
      unavailable = true;
    } finally {
      loading = false;
      showStatus();
    }
  }

  select.addEventListener("change", () => {
    localStorage.setItem(storageKey, select.value);
    renderAvengersGuide(avengersGuide, select.value);
    render();
  });
  filter.addEventListener("change", () => {
    search.value = "";
    const family = [...list.querySelectorAll(".collected-family")]
      .find((item) => item.dataset.collectedFamily === filter.value);
    if (family) family.open = true;
    familyStates.set(filter.value, true);
    render();
  });
  search.addEventListener("input", () => render({ expandMatches: true }));
  gapGuide.addEventListener("click", (event) => {
    const jump = event.target.closest("[data-reading-jump]");
    if (!jump) return;
    const volume = gapGuide.querySelector(`[data-reading-volume="${jump.dataset.readingJump}"]`);
    volume.open = true;
    volume.querySelector("summary").focus();
  });
  panel.addEventListener("error", (event) => {
    if (!event.target.matches(".collected-cover img")) return;
    event.target.hidden = true;
    event.target.nextElementSibling.hidden = false;
  }, true);
  document.addEventListener("spider-tab-change", () => {
    if (tabWasHidden && !panel.hidden) {
      for (const details of panel.querySelectorAll("details[open]")) details.open = false;
      familyStates.clear();
    }
    tabWasHidden = panel.hidden;
    refresh();
  });
  document.addEventListener("visibilitychange", refresh);
  window.setInterval(refresh, 60_000);
  renderAvengersGuide(avengersGuide, select.value);
  render();
  refresh();
}

initCollectedSection();
