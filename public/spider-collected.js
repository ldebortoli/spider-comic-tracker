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

const sharedCollectionLabels = {
  es: ["Posibles tomos que reunirían varias series", "Estos números todavía están pendientes en tomos grandes. Estimamos cuántos tomos harían falta si Panini volviera a reunir estas series. Para calcular el tamaño usamos como ejemplo tomos ya publicados. Este cálculo va por separado de la guía hasta Vuelta a casa.", "números USA", "tomos estimados", "Ejemplos de tomos ya publicados", "números USA pendientes"],
  en: ["Possible collections combining several series", "These issues are still missing from large collected editions. We estimate how many books it would take if Panini collected these series together again. Published examples give us an idea of their size. This estimate is separate from the reading guide up to Coming Home.", "US issues", "estimated books", "Examples of published collections", "pending US issues"],
  pt: ["Possíveis coletâneas com várias séries", "Essas edições ainda não saíram em coletâneas de grande formato. Estimamos quantos volumes seriam necessários se a Panini reunisse essas séries novamente. O tamanho é calculado com base em volumes já publicados. Essa estimativa é separada do guia de leitura até De Volta para Casa.", "edições dos EUA", "volumes estimados", "Exemplos de volumes já publicados", "edições dos EUA pendentes"],
  fr: ["Tomes qui pourraient réunir plusieurs séries", "Ces numéros restent à paraître en intégrale. Nous estimons combien de tomes il faudrait si Panini réunissait à nouveau ces séries. Les tomes déjà publiés servent de référence pour la taille. Ce calcul est distinct du guide de lecture jusqu’à Retour au foyer.", "numéros américains", "tomes estimés", "Exemples de tomes déjà publiés", "numéros américains à paraître"],
  it: ["Possibili volumi per più serie", "Questi numeri non sono ancora usciti in volumi di grande formato. Stimiamo quanti ne servirebbero se Panini riunisse di nuovo queste serie. Per calcolare la dimensione prendiamo a esempio i volumi già pubblicati. La stima è separata dalla guida di lettura fino a Tornando a casa.", "numeri USA", "volumi stimati", "Esempi di volumi già pubblicati", "numeri USA ancora da raccogliere"],
  de: ["Mögliche Sammelbände für mehrere Reihen", "Diese Hefte fehlen noch in großformatigen Sammelbänden. Wir schätzen, wie viele Bände nötig wären, wenn Panini diese Reihen erneut gemeinsam veröffentlichen würde. Für den Umfang dienen veröffentlichte Bände als Beispiel. Die Schätzung ist unabhängig vom Leseführer bis zur Heimkehr.", "US-Ausgaben", "geschätzte Bände", "Beispiele veröffentlichter Sammelbände", "noch nicht gesammelte US-Ausgaben"],
  ru: ["Возможные сборники нескольких серий", "Эти выпуски пока не выходили в больших сборниках. Мы оцениваем, сколько томов понадобится, если Panini снова объединит эти серии. Объём оценивается по уже изданным сборникам. Этот расчёт ведётся отдельно от путеводителя по чтению до «Возвращения домой».", "выпусков США", "томов по оценке", "Примеры изданных сборников", "выпусков США ещё не в сборниках"],
  ja: ["複数シリーズをまとめる場合の巻数", "以下の号は大型の総集編に未収録です。Paniniがこれらのシリーズを再びまとめた場合に何巻必要か、刊行済みの巻の収録数を参考に見積もっています。この見積もりは『帰郷』までの読書ガイドとは別です。", "米国版の号数", "推定巻数", "刊行済みの総集編の例", "未収録の米国版の号数"],
  zh: ["可能收录多个系列的合订本", "这些期数尚未收入大型合订本。我们参考已出版合订本的收录量，估算如果 Panini 再次合编这些系列，需要多少册。此估算与截至《归家》的阅读指南分开计算。", "期美国原刊", "预计册数", "已出版的合订本示例", "期尚未收录的美国原刊"]
};

function isMainAmazing(id) {
  return /^amazing(?:-\d+)?$/.test(id);
}

function showsSeriesEstimate(run) {
  const [first, last = first] = run.years.split("–").map(Number);
  return !run.annual && (["team", "web"].includes(run.id) || (first > 2001 && (last < 2014 || first > 2015) && !isMainAmazing(run.id)));
}

function renderSharedCollections(panel, plans, runs, visible, lang) {
  const [title, description, issues, books, precedents, pendingIssues] = sharedCollectionLabels[lang];
  const runTitles = new Map(runs.map((run) => [run.id, run.title]));
  const matches = new Set(visible.map((run) => run.id));
  const relevant = plans.filter((plan) =>
    plan.years.every((year) => Number(year) > 2001 && ![2014, 2015].includes(Number(year)))
    && !plan.members.some(isMainAmazing)
    && plan.members.some((id) => matches.has(id)));
  panel.hidden = !relevant.length;
  panel.querySelector("#collected-shared-title").textContent = title;
  panel.querySelector("#collected-shared-description").textContent = description;
  panel.querySelector("#collected-shared-list").innerHTML = relevant.map((plan) => {
    const [min, max] = plan.estimate;
    const estimate = min === max ? min : `${min}–${max}`;
    const ranges = plan.members.map((id) =>
      `<li><span lang="en">${escapeHtml(runTitles.get(id))}</span> ${formatCollectedRanges(plan.issues[id])}</li>`).join("");
    const sources = plan.precedents.map((book) =>
      `<li><a href="${escapeUrl(book.source)}" lang="es" target="_blank" rel="noopener noreferrer">${escapeHtml(book.title)}</a> (${book.size} ${issues})</li>`).join("");
    return `<section class="collected-plan">
      <h4>${plan.years.join(", ")} (${estimate} ${books})</h4>
      <p>${plan.size} ${pendingIssues}</p><ul>${ranges}</ul>
      <details><summary>${precedents}</summary><ul>${sources}</ul></details>
    </section>`;
  }).join("");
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
    const reference = inTeamUp && !primary;
    const fullIssues = announced ? planned : complete;
    if (!reference) issues.forEach((number) => fullIssues.add(number));
    if (!announced) partial.forEach((number) => excerpts.add(number));
    return [{ ...book, issues, partial, announced, primary, reference,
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
    for (const candidate of other.filter((item) => item.book !== book)) {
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

function renderCollectedRun(run, result, copy, date, open, booksOpen, ui = collectedUi("es")) {
  const metric = (label, value, style = "") =>
    `<span class="collected-metric"><strong class="${style}">${value}</strong><span>${label}</span></span>`;
  const range = (label, values, style = "") =>
    `<div><dt class="${style}">${label}</dt><dd>${formatCollectedRanges(values) || copy.none}</dd></div>`;
  const [min, max] = result.estimate;
  const [awaiting, otherBook, pendingTeamUp] = collectedAvailabilityLabels[ui.lang];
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
  function bookRow({ book, partial, hasExcerpts, proposed, issues, alternatives }) {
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
      book.line,
      book.announced && copy.announced,
      book.date && date(book.date),
      book.pages && `${book.pages} ${copy.pages}`
    ].filter(Boolean).join(" / ");
    const content = [
      partial ? `${copy.partial} (${formatCollectedRanges(issues)})` : formatCollectedRanges(issues),
      !seen.has(book) && book.extras?.[run.id]
    ].filter(Boolean).join(" + ");
    seen.add(book);
    const source = escapeUrl(book.source);
    const cover = escapeUrl(book.cover || "");
    const secondSource = book.distributor
      ? ` / <a href="${escapeUrl(book.distributor)}" target="_blank" rel="noopener noreferrer">SD Distribuciones</a>` : "";
    return `<li class="collected-book">
      <a class="collected-book-link" lang="es" href="${source}" target="_blank" rel="noopener noreferrer">
        <span class="collected-cover">${cover ? `<img src="${cover}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ""}
          <span lang="${ui.lang}" ${cover ? "hidden" : ""}>${ui.noCover}</span></span>
        <span>${escapeHtml(book.title)}</span>
      </a>
      <span class="collected-book-range">${escapeHtml(content)}</span>
      ${issues.some((issue) => book.joint.includes(issue)) ? `<span class="collected-book-format">${readingPlanLabels[ui.lang][3]}</span>` : ""}
      ${storyList(book, issues)}
      <span class="collected-book-format">${escapeHtml(edition)}${secondSource}</span>
      ${editionsList}
    </li>`;
  }
  const pending = result.missing.filter((issue) => !result.announced.includes(issue));
  const projected = new Set(run.id === "team" && !result.records.some((book) => book.primary && book.issues.includes(91))
    ? pending.filter((issue) => issue >= 91 && issue <= 115) : []);
  const gridRecords = result.records.map((book) => book.joint.length ? {
    ...book, issues: [...book.issues, ...book.joint], partial: book.partial.filter((issue) => !book.joint.includes(issue))
  } : book);
  const bookList = collectedBookSegments(gridRecords, pending, projected).map((segment) => {
    const first = bookRow(segment);
    const companions = [...segment.alternatives.values()].map((item) => {
      const issues = item.issues.filter((issue) => item.book.joint.includes(issue));
      return issues.length ? bookRow({ ...item, issues, alternatives: new Map() }) : "";
    }).join("");
    return first + companions;
  }).join("");
  return `<details class="collected-run" data-collected-run="${run.id}" ${open ? "open" : ""}>
    <summary>
      <span class="collected-run-name"><span lang="en">${escapeHtml(run.title)}</span><small>${escapeHtml(run.years)}</small></span>
      <span class="collected-metrics">
        ${metric(copy.covered, `${result.covered.length}/${run.total}`, "collected-covered")}
        ${metric(copy.missing, result.missing.length, "collected-missing")}
        ${showsSeriesEstimate(run) ? metric(copy.estimate, min === max ? min : `${min}–${max}`) : ""}
      </span>
    </summary>
    <div class="collected-run-body">
      <progress class="collected-progress" value="${result.covered.length}" max="${run.total}" aria-label="${copy.covered}"></progress>
      <dl class="collected-ranges">
        ${range(copy.covered, result.covered, "collected-covered")}
        ${range(copy.missing, result.missing, "collected-missing")}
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
  const shared = document.getElementById("collected-shared");
  const cloneGuide = document.getElementById("collected-clone-guide");
  const gapGuide = document.getElementById("collected-gap-guide");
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
  let snapshot = { runs: collectedRuns, books: collectedBooks, asOf: collectedAsOf, groups: [], plans: [] };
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
    const membership = new Set(snapshot.books.flatMap((book) => [...Object.keys(book.issues), ...Object.keys(book.partial || {})]));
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
      if (query) return `${run.title} ${groups.get(run.family)?.title || ""} ${run.years}`.toLocaleLowerCase(lang).includes(query);
      if (mode === "clone") return run.cloneReplacement;
      if (mode === "annuals") return run.annual;
      if (mode === "covered") return membership.has(run.id);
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
    renderSharedCollections(shared, snapshot.plans, snapshot.runs, visible, lang);
    const open = new Set([...list.querySelectorAll(".collected-run[open]")].map((row) => row.dataset.collectedRun));
    const openBooks = new Set([...list.querySelectorAll(".collected-booklist[open]")].map((row) => row.closest(".collected-run").dataset.collectedRun));
    const sections = new Map();
    for (const run of visible) {
      const family = mode === "clone" ? "clone" : groups.has(run.family) ? run.family : "other";
      const result = summarizeCollectedRun(run, snapshot.books, snapshot.asOf);
      const html = renderCollectedRun(run, result, copy, date, open.has(run.id), openBooks.has(run.id), ui);
      sections.set(family, (sections.get(family) || "") + html);
    }
    list.innerHTML = [...sections].map(([id, html]) => {
      const family = groups.get(id);
      if (!snapshot.groups.length) return html;
      const reading = family?.reading
        ? `<p class="collected-reading muted"><strong>${ui.reading}</strong> ${escapeHtml(family.reading)}
          ${family.source ? `<a href="${escapeUrl(family.source)}" target="_blank" rel="noopener noreferrer">${ui.source}</a>` : ""}</p>` : "";
      const title = id === "clone" ? cloneSagaTitles[lang] : family?.title || ui.other;
      const expanded = query ? expandMatches || visibleFamilyStates.get(id) === true : familyStates.get(id) === true;
      return `<details class="collected-family" data-collected-family="${escapeHtml(id)}" ${expanded ? "open" : ""}>
        <summary><h3>${escapeHtml(title)}</h3></summary>${reading}${html}</details>`;
    }).join("") || `<p class="muted">${ui.empty}</p>`;
  }

  async function refresh() {
    if (panel.hidden || document.hidden || loading || list.contains(document.activeElement)
      || shared.contains(document.activeElement) || cloneGuide.contains(document.activeElement) || gapGuide.contains(document.activeElement)) return;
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
  list.addEventListener("error", (event) => {
    if (event.target.tagName !== "IMG") return;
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
  render();
  refresh();
}

initCollectedSection();
