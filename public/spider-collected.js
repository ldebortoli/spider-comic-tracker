const collectedCopy = {
  es: {
    tab: "Tomos grandes", title: "Tomos grandes de Spiderman", language: "Idioma de esta sección",
    intro: "Series clásicas en tomos de Panini España. Revisión del",
    covered: "Cubiertos", missing: "Faltan", estimate: "Tomos estimados", none: "Ninguno",
    partial: "Solo fragmentos", announced: "Ya anunciados", books: "Qué tomo trae cada número", pages: "págs.",
    method: "Qué se cuenta y cómo se estima", guide: "Guías de lectura Marvel (Panini)", plan: "Plan editorial 2026 (Panini)",
    scope: "Se cuentan los números regulares enteros en Marvel Gold (Omnigold), Marvel Héroes, Omnibus y los integrales grandes de Panini / SD. Cada número cuenta una sola vez. Los anuales, especiales y fragmentos quedan fuera del total. En Amazing se sigue la primera etapa hasta el #441.",
    calculation: "La estimación usa entre 18 y 26 números USA por tomo y descuenta los números ya anunciados. Los tomos pueden mezclar varias series, así que las estimaciones no se suman."
  },
  en: {
    tab: "Oversized collections", title: "Spider-Man oversized collections", language: "Section language",
    intro: "Classic runs in Panini Spain collections. Reviewed",
    covered: "Collected", missing: "Missing", estimate: "Estimated books", none: "None",
    partial: "Excerpts only", announced: "Announced", books: "Which book collects each issue", pages: "pp.",
    method: "What counts and how we estimate", guide: "Marvel reading guides (Panini)", plan: "2026 publishing plan (Panini)",
    scope: "Coverage counts complete regular issues in Marvel Gold (Omnigold), Marvel Héroes, Omnibus and large Panini / SD collections. Each issue counts once. Annuals, specials and excerpts are outside the totals. Amazing covers the original run through #441.",
    calculation: "The estimate uses 18 to 26 US issues per book and deducts issues already announced. Books can collect several runs, so the estimates cannot be added together."
  },
  pt: {
    tab: "Volumes grandes", title: "Volumes grandes do Homem-Aranha", language: "Idioma desta seção",
    intro: "Séries clássicas em volumes da Panini Espanha. Revisão de",
    covered: "Reunidos", missing: "Faltam", estimate: "Volumes estimados", none: "Nenhum",
    partial: "Apenas trechos", announced: "Já anunciados", books: "Qual volume traz cada edição", pages: "págs.",
    method: "O que conta e como estimamos", guide: "Guias de leitura Marvel (Panini)", plan: "Plano editorial de 2026 (Panini)",
    scope: "Contam as edições regulares completas em Marvel Gold (Omnigold), Marvel Héroes, Omnibus e nas grandes coletâneas Panini / SD. Cada edição conta uma vez. Anuais, especiais e trechos ficam fora dos totais. Amazing abrange a fase original até o nº 441.",
    calculation: "A estimativa considera de 18 a 26 edições dos EUA por volume e desconta as já anunciadas. Um volume pode reunir várias séries, por isso as estimativas não devem ser somadas."
  },
  fr: {
    tab: "Intégrales", title: "Les intégrales Spider-Man", language: "Langue de la rubrique",
    intro: "Les séries classiques chez Panini Espagne. Vérifié le",
    covered: "Recueillis", missing: "Manquants", estimate: "Tomes estimés", none: "Aucun",
    partial: "Extraits uniquement", announced: "Déjà annoncés", books: "Les numéros dans chaque tome", pages: "p.",
    method: "Périmètre et mode de calcul", guide: "Guides de lecture Marvel (Panini)", plan: "Programme éditorial 2026 (Panini)",
    scope: "Le total compte les numéros réguliers complets dans Marvel Gold (Omnigold), Marvel Héroes, Omnibus et les grandes intégrales de Panini / SD. Chaque numéro compte une seule fois. Les annuels, hors-séries et extraits sont exclus. Pour Amazing, la série d’origine est suivie jusqu’au nº 441.",
    calculation: "L’estimation prévoit 18 à 26 numéros américains par tome et déduit les numéros annoncés. Un tome peut réunir plusieurs séries, les estimations ne s’additionnent donc pas."
  },
  it: {
    tab: "Volumi integrali", title: "I volumi integrali di Spider-Man", language: "Lingua della sezione",
    intro: "Serie classiche nei volumi Panini Spagna. Verifica del",
    covered: "Raccolti", missing: "Mancanti", estimate: "Volumi stimati", none: "Nessuno",
    partial: "Solo estratti", announced: "Già annunciati", books: "In quale volume si trova ogni numero", pages: "pp.",
    method: "Criteri di conteggio e stima", guide: "Guide di lettura Marvel (Panini)", plan: "Piano editoriale 2026 (Panini)",
    scope: "Contano i numeri regolari integrali delle collane Marvel Gold (Omnigold), Marvel Héroes, Omnibus e le grandi raccolte Panini / SD. Ogni numero conta una volta. Annual, speciali ed estratti sono esclusi. Amazing copre la serie originale fino al n. 441.",
    calculation: "La stima si basa su 18–26 numeri USA per volume e sottrae quelli già annunciati. Un volume può raccogliere più serie, quindi le stime non vanno sommate."
  },
  de: {
    tab: "Sammelbände", title: "Spider-Man im Sammelband", language: "Sprache dieses Bereichs",
    intro: "Klassische Serien bei Panini Spanien. Stand",
    covered: "Enthalten", missing: "Fehlend", estimate: "Geschätzte Bände", none: "Keine",
    partial: "Nur Auszüge", announced: "Bereits angekündigt", books: "Welche Ausgabe in welchem Band steht", pages: "S.",
    method: "Zählweise und Schätzung", guide: "Marvel-Leseführer (Panini)", plan: "Verlagsprogramm 2026 (Panini)",
    scope: "Gezählt werden vollständige reguläre US-Ausgaben in Marvel Gold (Omnigold), Marvel Héroes, Omnibus und großen Sammlungen von Panini / SD. Jede Ausgabe zählt einmal. Jahrbücher, Specials und Auszüge bleiben außen vor. Amazing umfasst die ursprüngliche Serie bis Nr. 441.",
    calculation: "Die Schätzung rechnet mit 18 bis 26 US-Ausgaben pro Band und zieht bereits angekündigte Ausgaben ab. Da ein Band mehrere Reihen enthalten kann, lassen sich die Schätzwerte nicht addieren."
  },
  ru: {
    tab: "Большие сборники", title: "Большие сборники о Человеке-пауке", language: "Язык раздела",
    intro: "Классические серии в сборниках Panini España. Проверено",
    covered: "Собрано", missing: "Не хватает", estimate: "Оценка числа томов", none: "Нет",
    partial: "Только фрагменты", announced: "Уже анонсированы", books: "В каких томах искать выпуски", pages: "стр.",
    method: "Как считаются выпуски и тома", guide: "Путеводители по комиксам Marvel (Panini)", plan: "Издательский план на 2026 год (Panini)",
    scope: "В зачёт идут полные регулярные выпуски в Marvel Gold (Omnigold), Marvel Héroes, Omnibus и крупных сборниках Panini / SD. Каждый выпуск учитывается один раз. Ежегодники, спецвыпуски и фрагменты исключены. Для Amazing учтена первая серия до № 441.",
    calculation: "Оценка исходит из 18–26 американских выпусков на том и исключает уже анонсированные выпуски. В один том могут войти разные серии, поэтому оценки нельзя складывать."
  },
  ja: {
    tab: "大型総集編", title: "スパイダーマンの大型総集編", language: "このセクションの言語",
    intro: "Panini Españaの大型総集編に収録されたクラシックシリーズ。確認日",
    covered: "収録済み", missing: "未収録", estimate: "残りの推定巻数", none: "なし",
    partial: "一部のみ収録", announced: "刊行予定", books: "各巻の収録号", pages: "ページ",
    method: "集計対象と巻数の推定方法", guide: "マーベル作品の読書ガイド（Panini）", plan: "2026年の刊行計画（Panini）",
    scope: "Marvel Gold（Omnigold）、Marvel Héroes、Omnibus、Panini / SDの大型総集編に全編が収録された通常号を1号ずつ数えます。年刊号、特別号、抜粋は集計外です。Amazingの対象は初期シリーズの第441号までです。",
    calculation: "1巻あたり米国版18〜26号として推定し、刊行予定分は差し引きます。1巻に複数シリーズが入ることがあるため、推定巻数は合計できません。"
  },
  zh: {
    tab: "大型合订本", title: "蜘蛛侠大型合订本", language: "本栏语言",
    intro: "Panini 西班牙版合订本中的经典系列。核对日期",
    covered: "已收录", missing: "未收录", estimate: "预计还需册数", none: "无",
    partial: "仅节选", announced: "已公布", books: "每册收录的期号", pages: "页",
    method: "统计范围与估算方法", guide: "漫威漫画阅读指南（Panini）", plan: "2026 年出版计划（Panini）",
    scope: "统计 Marvel Gold（Omnigold）、Marvel Héroes、Omnibus 和 Panini / SD 大型合订本中完整收录的正刊，每期只计一次。年刊、特刊和节选不计入总数。Amazing 仅统计初版系列至第 441 期。",
    calculation: "按每册收录 18 至 26 期美国原刊估算，并扣除已公布的期数。一册可能包含多个系列，因此各系列的估算册数不能相加。"
  }
};

function expandCollectedRanges(ranges) {
  if (!ranges) return [];
  return ranges.split(",").flatMap((range) => {
    const [first, last = first] = range.split("-").map(Number);
    return Array.from({ length: last - first + 1 }, (_, offset) => first + offset);
  });
}

function formatCollectedRanges(numbers) {
  const ranges = [];
  for (const number of numbers) {
    const previous = ranges.at(-1);
    if (previous && previous[1] === number - 1) previous[1] = number;
    else ranges.push([number, number]);
  }
  return ranges.map(([first, last]) => first === last ? `#${first}` : `#${first}–${last}`).join(", ");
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
    const fullIssues = announced ? planned : complete;
    issues.forEach((number) => fullIssues.add(number));
    if (!announced) partial.forEach((number) => excerpts.add(number));
    return [{ ...book, issues, partial, announced }];
  });
  const regular = Array.from({ length: run.total }, (_, index) => index + 1);
  const covered = regular.filter((number) => complete.has(number));
  const missing = regular.filter((number) => !complete.has(number));
  const partial = missing.filter((number) => excerpts.has(number));
  const announced = missing.filter((number) => planned.has(number));
  const estimate = [...collectedIssuesPerBook].reverse()
    .map((perBook) => Math.ceil((missing.length - announced.length) / perBook));
  return { covered, missing, partial, announced, estimate, records };
}

function renderCollectedRun(run, result, copy, date, open, booksOpen) {
  const metric = (label, value, style = "") =>
    `<span class="collected-metric"><strong class="${style}">${value}</strong><span>${label}</span></span>`;
  const range = (label, values, style = "") =>
    `<div><dt class="${style}">${label}</dt><dd>${formatCollectedRanges(values) || copy.none}</dd></div>`;
  const [min, max] = result.estimate;
  function bookRow(book) {
    const edition = [
      book.line,
      book.announced && copy.announced,
      book.date && date(book.date),
      book.pages && `${book.pages} ${copy.pages}`
    ].filter(Boolean).join(" / ");
    const content = [
      formatCollectedRanges(book.issues),
      book.partial.length && `${copy.partial} (${formatCollectedRanges(book.partial)})`,
      book.extras?.[run.id]
    ].filter(Boolean).join(" + ");
    const secondSource = book.distributor
      ? ` / <a href="${escapeHtml(book.distributor)}" target="_blank" rel="noopener noreferrer">SD Distribuciones</a>` : "";
    return `<li class="collected-book">
      <div><a lang="es" href="${escapeHtml(book.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(book.title)}</a>
        <span class="collected-book-format">${edition}${secondSource}</span></div>
      <span>${content}</span>
    </li>`;
  }
  const featuredBook = result.records.find((book) => book.featured);
  const bookList = result.records.filter((book) => book !== featuredBook).map(bookRow).join("");
  return `<details class="collected-run" data-collected-run="${run.id}" ${open ? "open" : ""}>
    <summary>
      <span class="collected-run-name"><span lang="en">${run.title}</span><small>${run.years}</small></span>
      <span class="collected-metrics">
        ${metric(copy.covered, `${result.covered.length}/${run.total}`, "collected-covered")}
        ${metric(copy.missing, result.missing.length, "collected-missing")}
        ${metric(copy.estimate, min === max ? min : `${min}–${max}`)}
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
      ${featuredBook ? `<ul class="collected-books collected-featured">${bookRow(featuredBook)}</ul>` : ""}
      <details class="collected-booklist" ${booksOpen ? "open" : ""}>
        <summary>${copy.books}</summary>
        <ul class="collected-books">${bookList}</ul>
      </details>
    </div>
  </details>`;
}

function initCollectedSection() {
  const panel = document.getElementById("tomos-spiderman");
  const list = document.getElementById("collected-series");
  const select = document.getElementById("collected-language");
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
  const results = collectedRuns.map((run) => summarizeCollectedRun(run, collectedBooks, collectedAsOf));

  function render() {
    const lang = select.value;
    const copy = collectedCopy[lang];
    const date = (value) => new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value));
    panel.lang = select.selectedOptions[0].lang;
    document.getElementById("tab-collected").lang = panel.lang;
    for (const [id, key] of Object.entries(textIds)) document.getElementById(id).textContent = copy[key];
    document.getElementById("collected-intro").textContent = `${copy.intro} ${date(collectedAsOf)}.`;
    const open = new Set([...list.querySelectorAll(".collected-run[open]")].map((row) => row.dataset.collectedRun));
    const openBooks = new Set([...list.querySelectorAll(".collected-booklist[open]")].map((row) => row.closest(".collected-run").dataset.collectedRun));
    if (!list.children.length) open.add("web");
    list.innerHTML = collectedRuns.map((run, index) =>
      renderCollectedRun(run, results[index], copy, date, open.has(run.id), openBooks.has(run.id))
    ).join("");
  }

  select.addEventListener("change", () => {
    localStorage.setItem(storageKey, select.value);
    render();
  });
  render();
}

initCollectedSection();
