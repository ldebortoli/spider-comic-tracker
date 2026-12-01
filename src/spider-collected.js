const fs = require("node:fs");
const path = require("node:path");
const { collectedAsOf, collectedBooks, collectedRuns, collectedClassicAnnuals } = require("../public/spider-collected-data");
const { normalizeText } = require("./utils");
const { estimateSharedCollections } = require("./spider-collected-estimates");

const spanishToday = new Intl.DateTimeFormat("sv-SE", { dateStyle: "short", timeZone: "Europe/Madrid" });
const families = [
  ["amazing", "The Amazing Spider-Man / Amazing Scarlet Spider / Superior Spider-Man", "Amazing #406 → Amazing Scarlet Spider #1–2 → Amazing #407 / Amazing #700 → Superior Spider-Man (2013) → Amazing (2014)", "https://www.comics.org/series/10341/", "The Amazing Spider-Man"],
  ["web", "Marvel Team-Up / Web of Spider-Man / Web of Scarlet Spider / The Sensational Spider-Man", "Marvel Team-Up #150 → Web of Spider-Man #1–129 → Web of Scarlet Spider #1–4 → The Sensational Spider-Man #0", "https://www.comics.org/series/3059/", "Marvel Team-Up / Web of Spider-Man"],
  ["spectacular", "The Spectacular Spider-Man / Spectacular Scarlet Spider", "Spectacular #229 → Spectacular Scarlet Spider #1–2 → Spectacular #230", "https://www.comics.org/series/14047/", "The Spectacular Spider-Man"],
  ["spider", "Spider-Man / Scarlet Spider / Peter Parker: Spider-Man", "Spider-Man #63 → Scarlet Spider #1–2 → Spider-Man #64 / Spider-Man #75 → Peter Parker: Spider-Man", "https://marvel.fandom.com/wiki/Scarlet_Spider_Vol_1_2", "Spider-Man / Peter Parker: Spider-Man"],
  ["unlimited", "Spider-Man Unlimited / Scarlet Spider Unlimited", "Spider-Man Unlimited #10 → Scarlet Spider Unlimited #1 → Spider-Man Unlimited #11", "https://www.comics.org/issue/246355/?display=grid", "Spider-Man Unlimited"],
  ["knights", "Marvel Knights Spider-Man / The Sensational Spider-Man", "Marvel Knights Spider-Man #22 → The Sensational Spider-Man #23"],
  ["ultimate", "Ultimate Spider-Man (2000–2014)", "Ultimate Spider-Man (2000) #1–133 → Ultimate Spider-Man (2009) #1–15, #150–160"],
  ["ultimate-2024", "Ultimate Spider-Man (2024)"],
  ["miles", "Miles Morales: Spider-Man", "Ultimate Comics Spider-Man (2011) → Miles Morales: Ultimate Spider-Man → Spider-Man (2016) → Miles Morales: Spider-Man", "https://www.marvel.com/articles/comics/where-to-start-comics-guide-miles-morales-spider-man"],
  ["gwen", "Spider-Gwen / Ghost-Spider", "Spider-Gwen (2015) → Spider-Gwen: Ghost-Spider (2018) → Ghost-Spider (2019)", "https://share.marvel.com/comics/discover/1029/ghost-spider"],
  ["mayday", "Spider-Girl (Mayday Parker)", "Spider-Girl (1998) → Amazing Spider-Girl → Spectacular Spider-Girl", "https://www.marvel.com/comics/series/11029/spectacular_spidergirl_2010_present"]
];

// Families group editorial continuations. Each US volume keeps its own issue numbers.
const continuities = new Map([
  ["marvel team-up@1", ["team", "web", 0]],
  ["marvel team-up@2", ["marvel-team-up-2", "web", 4, "1-11", 1997]],
  ["marvel team-up@3", ["marvel-team-up-3", "web", 5, "1-25", 2004]],
  ["marvel team-up@4", ["marvel-team-up-4", "web", 8, "1-6", 2019]],
  ["web of spider-man@1", ["web", "web", 1]],
  ["web of scarlet spider@1", ["web-of-scarlet-spider-1", "web", 2, "1-4"]],
  ["sensational spider-man@1", ["sensational-spider-man-1", "web", 3, "-1,0-33", 1996]],
  ["untold tales of spider-man@1", ["untold-tales-of-spider-man-1", "untold tales of spider-man", 1, "-1,1-25", 1995]],
  ["venom: seed of darkness@1", ["venom-seed-of-darkness-1", "venom", 1, "-1", 1997]],
  ["web of spider-man@2", ["web-of-spider-man-2", "web", 6, "1-12", 2009]],
  ["web of spider-man@3", ["web-of-spider-man-3", "web", 9, "1", 2024]],
  ["amazing spider-man@1", ["amazing", "amazing", 1]],
  ["amazing scarlet spider@1", ["amazing-scarlet-spider-1", "amazing", 1.5, "1-2"]],
  ["amazing spider-man@2", ["amazing-2", "amazing", 2, "1-58,500-700", 1999]],
  ["superior spider-man@1", ["superior-spider-man-1", "amazing", 2.5, "1-33", 2013]],
  ["amazing spider-man@3", ["amazing-3", "amazing", 3, "1-18", 2014]],
  ["amazing spider-man@4", ["amazing-4", "amazing", 4, "1-32,789-801", 2015]],
  ["amazing spider-man@5", ["amazing-5", "amazing", 5, "1-93", 2018]],
  ["amazing spider-man@6", ["amazing-6", "amazing", 6, "1-70", 2022]],
  ["amazing spider-man@7", ["amazing-7", "amazing", 7, "", 2025]],
  ["spectacular spider-man@1", ["spectacular", "spectacular", 1]],
  ["spectacular scarlet spider@1", ["spectacular-scarlet-spider-1", "spectacular", 1.5, "1-2"]],
  ["peter parker: the spectacular spider-man@1", ["peter-parker-the-spectacular-spider-man-1", "spectacular", 4, "", 2017]],
  ["spider-man@1", ["spider", "spider", 1]],
  ["scarlet spider@1", ["scarlet-spider-1", "spider", 1.5, "1-2"]],
  ["peter parker: spider-man@1", ["peter-parker-spider-man-1", "spider", 2, "1-57", 1999]],
  ["scarlet spider unlimited@1", ["scarlet-spider-unlimited-1", "unlimited", 1.5, "1"]],
  ["marvel knights spider-man@1", ["marvel-knights-spider-man-1", "knights", 1, "1-22", 2004]],
  ["sensational spider-man@2", ["sensational-spider-man-2", "knights", 2, "23-41", 2006]],
  ["ultimate spider-man@1", ["ultimate-spider-man-1", "ultimate", 1, "1-133,200", 2000]],
  ["ultimate spider-man@2", ["ultimate-spider-man-2", "ultimate", 2, "1-15,150-160", 2009]],
  ["ultimate spider-man@3", ["ultimate-spider-man-3", "ultimate-2024", 1, "1-24", 2024]],
  ["ultimate comics spider-man@1", ["ultimate-comics-spider-man-1", "miles", 1]],
  ["miles morales: ultimate spider-man@1", ["miles-morales-ultimate-spider-man-1", "miles", 2]],
  ["spider-man@2", ["spider-man-2", "miles", 3, "", 2016]],
  ["spider-gwen: ghost-spider@1", ["spider-gwen-ghost-spider-1", "gwen", 3]],
  ["ghost-spider@1", ["ghost-spider-1", "gwen", 4]],
  ["spider-gwen: the ghost-spider@1", ["spider-gwen-the-ghost-spider-1", "gwen", 5]],
  ["all-new spider-gwen: the ghost-spider@1", ["all-new-spider-gwen-the-ghost-spider-1", "gwen", 6]],
  ["spider-girl@1", ["spider-girl-1", "mayday", 1]],
  ["amazing spider-girl@1", ["amazing-spider-girl-1", "mayday", 2]],
  ["spectacular spider-girl@1", ["spectacular-spider-girl-1", "mayday", 3]],
  ["spectacular spider-girl@2", ["spectacular-spider-girl-2", "mayday", 4]]
]);

const editorialGroups = new Map([
  ["amazing spider-man", "amazing"], ["spectacular spider-man", "spectacular"],
  ["marvel team-up", "web"], ["web of spider-man", "web"],
  ["spider-man", "spider"], ["spider-man unlimited", "unlimited"],
  ["miles morales spider-man", "miles"], ["spider-gwen", "gwen"]
]);
const classicAnnuals = new Map(collectedClassicAnnuals.map((annual) => [annual.name.toLowerCase(), annual]));

const cloneReplacements = [
  "amazing-scarlet-spider-1", "spectacular-scarlet-spider-1", "scarlet-spider-1",
  "web-of-scarlet-spider-1", "scarlet-spider-unlimited-1"
];

const runKey = (name, volume) => `${name.toLowerCase().replace(/^the /, "")}@${volume}`;
const canonicalRunNames = new Map([
  ["Peter Parker, The Spectacular Spider-Man", "Spectacular Spider-Man"],
  ["Peter Parker, The Spectacular Spider-Man Annual", "Spectacular Spider-Man Annual"],
  ["Marvel Knights: Spider-Man", "Marvel Knights Spider-Man"]
]);
const disambiguatedIds = new Map([
  ["peter parker: the spectacular spider-man annual@1", "peter-parker-the-spectacular-spider-man-annual-2018"],
  ["spider-man & wolverine@1", "spider-man-and-wolverine-2025"]
]);
const regularSeries = /\b(?:spider|spiderman|spider[- ](?:man|woman|girl)|scarlet spider|silk|arachne|araña|marvel team[- ]up|ghost[- ]spider|web warriors|venom|carnage|black cat|silver sable|spider-verse|spider-geddon)\b|^peter parker$/i;
const spiderEvents = /^(?:Clone Conspiracy(?: Omega)?|Dark Web(?: Finale)?|Sinister War|Jackpot|Red Goblin: Red Death)$/i;
const ownedCrossoverRuns = new Set(["civil war@1", "ff@1", "fantastic four@3"]);
const lomoRojoDetails = new Map([
  [45, { "web-of-spider-man-2": [1, 1, "Spectacular Spider-Girl"] }],
  [46, { "web-of-spider-man-2": [1, 2, "Spectacular Spider-Girl"] }],
  [47, { "web-of-spider-man-2": [3, 3, "Spectacular Spider-Girl"] }],
  [48, { "web-of-spider-man-2": [4, 4, "Spectacular Spider-Girl"] }],
  [49, { "web-of-spider-man-2": [5, 5, "Spectacular Spider-Girl"] }],
  [51, { "web-of-spider-man-2": [6, 6, "Spectacular Spider-Girl"] }],
  [52, { "amazing-2": [634, 637, "Spidey Sundays"], "web-of-spider-man-2": [7, 7, "Spectacular Spider-Girl"] }],
  [54, { "web-of-spider-man-2": [7, 7, "Spectacular Spider-Girl"] }],
  [55, { "amazing-2": [638, 641, "Spidey Sundays"] }],
  [56, { "amazing-2": [642, 645, "Spidey Sundays"] }],
  [57, { "amazing-2": [647, 647, "J. Jonah Jameson – The Musical (Asombroso Spiderman #58)"] }]
]);
const lomoRojoTitles = new Map([[52, "Cacería Macabra"], [55, "Un momento en el tiempo"], [56, "El origen de las especies"]]);
const sourcePrefix = "https://fichas.universomarvel.com/esp/";
const splitOwnedStories = [
  ["amazing-2", 601, ["sppan2043", "Asombroso Spiderman #44"], ["sppan2044", "Asombroso Spiderman #43"]],
  ["web-of-spider-man-2", 12, ["sppan2056", "Asombroso Spiderman #57"], ["sppan2057", "Asombroso Spiderman #56"]],
  ...[[9, "Reflections", 54], [10, "Negative Reinforcement", 54], [11, "Double-Edged Sword", 57]]
    .map(([issue, story, magazine]) => ["web-of-spider-man-2", issue, [`sppan20${magazine}`, story], ["asppresp12", `Asombroso Spiderman #${magazine}`]])
];
const collectedLine = /(?:marvel (?:gold|h[eé]roes|omnibus|limited edition)|biblioteca .*omnibus|integral|colecci[oó]n completa|colecci[oó]n extra superh[eé]roes|-(?:sclam|sclmh|somni|slesd|smain|scesu|scolc)\d+[a-z]?-es01)/i;
const namedIntegral = /\b(?:omnibus|integral|colecci[oó]n completa)\b|-(?:somni|smain|scolc)\d/i;
const isoDay = /^\d{4}-\d{2}-\d{2}$/;

function rangeNumbers(spec) {
  return spec.split(",").flatMap((part) => {
    const [start, end = start] = part.split(/(?<=\d)-/).map(Number);
    return Array.from({ length: Math.max(0, Math.min(end - start + 1, 500)) }, (_, index) => start + index);
  });
}

function collectRuns(rows, asOf, relatedOwnedIssues) {
  const runs = new Map();
  const definitions = new Map(collectedRuns.map((run) => [run.id, run]));
  const add = (name, volume) => {
    const key = runKey(name, volume);
    if (!runs.has(key)) {
      const defaultId = disambiguatedIds.get(key) || `${normalizeText(name).replaceAll(" ", "-")}-${volume}`;
      const annual = /\bannual\b/i.test(name);
      const classic = volume === 1 ? classicAnnuals.get(key.split("@")[0]) : undefined;
      const [id = classic?.id || defaultId, group, order = volume, spec, startYear] = continuities.get(key) || [];
      const seed = definitions.get(id);
      const base = key.split("@")[0].replace(/\s+annual$/, "");
      const parentName = annual ? base.split("/")[0] : base;
      const sibling = annual ? continuities.get(`${parentName}@${volume}`) : undefined;
      const family = group || classic?.family || sibling?.[1] || editorialGroups.get(parentName.replace(": ", " ")) || normalizeText(parentName);
      const fixed = seed ? seed.numbers || rangeNumbers(`1-${seed.total}`) : spec ? rangeNumbers(spec) : [];
      runs.set(key, { id, title: seed?.title || `${name} (Vol. ${volume})`, name, volume, family,
        order: classic?.order ?? (annual ? (sibling?.[2] ?? volume) + 0.25 : order), annual, seed, startYear, fixed, dates: new Map() });
    }
    return runs.get(key);
  };
  for (const [key, [, , , spec]] of continuities) {
    if (!spec && !["amazing spider-man@7"].includes(key)) continue;
    const [name, volume] = key.split("@");
    const title = name.replace(/\b\w/g, (character) => character.toUpperCase());
    add(title, Number(volume));
  }
  for (const [name, volume] of [
    ["Web of Spider-Man", 1], ["Amazing Spider-Man", 1], ["Spectacular Spider-Man", 1], ["Marvel Team-Up", 1], ["Spider-Man", 1]
  ]) add(name, volume);
  for (const annual of collectedClassicAnnuals) add(annual.name, 1);
  for (const row of rows) {
    const { series_name: name, volume_number: volume, issue_label: label, release_date: date, issue_number: issue } = row;
    if ((!regularSeries.test(name) && !spiderEvents.test(name) && !(name === "Amazing Fantasy" && issue === 15)
      && !relatedOwnedIssues.has(`${runKey(name, volume)}@${label}`))
      || /\((?:uk|mx|pro action)\)|\b(?:hc|tpb)\b/i.test(name)
      || !volume || issue < 0 || String(issue) !== label || !isoDay.test(date) || date > asOf) continue;
    if (name === "Peter Parker, Spider-Man" && issue === 156) continue;
    const run = add(canonicalRunNames.get(name) || name, volume);
    run.dates.set(issue, date);
  }
  return [...runs.values()].map((run) => {
    const { seed, startYear, fixed, dates, ...details } = run;
    const numbers = fixed.length ? fixed : [...dates.keys()].sort((left, right) => left - right);
    const publicationDates = [...dates.values()].sort();
    const year = startYear || Number(seed?.years.slice(0, 4)) || Number(publicationDates[0]?.slice(0, 4));
    const end = Math.max(year, Number(publicationDates.at(-1)?.slice(0, 4)) || year, run.id === "ultimate-spider-man-3" ? 2026 : year);
    return { ...details, year, dates, numbers, total: numbers.length,
      years: seed?.years || (end === year ? String(year) : `${year}–${end}`) };
  }).filter((run) => run.total);
}

function collectOwnedBooks(rows, runs) {
  const series = new Map(runs.map((run) => [runKey(run.name, run.volume), run]));
  const byRun = new Map();
  const unlinkedOwnedBooks = [];
  const examined = new Set();
  const sources = new Set(rows.map((book) => book.source));
  const splitByEdition = new Map();
  for (const [id, number, ...editions] of splitOwnedStories) {
    const complete = editions.every(([source]) => sources.has(`${sourcePrefix}${source}.html`));
    for (const [source, missing] of editions) {
      const url = `${sourcePrefix}${source}.html`;
      const pieces = splitByEdition.get(url) || [];
      pieces.push({ id, label: String(number), number, missing, complete });
      splitByEdition.set(url, pieces);
    }
  }
  for (const { editionId, series: name, volume, number, label, ...book } of rows) {
    book.date = isoDay.test(book.date) ? book.date : null;
    const localNumber = Number(book.source?.match(/^https:\/\/fichas\.universomarvel\.com\/esp\/sppan20(\d{2})\.html$/i)?.[1]);
    const arc = lomoRojoTitles.get(localNumber);
    if (arc) book.title = `${book.title}: ${arc}`;
    const excerpts = lomoRojoDetails.get(localNumber);
    const editionFor = (id) => {
      if (!byRun.has(id)) byRun.set(id, new Map());
      const editions = byRun.get(id);
      if (!editions.has(editionId)) editions.set(editionId, { ...book, issues: [] });
      return editions.get(editionId);
    };
    const split = splitByEdition.get(book.source) || [];
    if (!examined.has(editionId)) {
      for (const [id, [first, last, missing]] of Object.entries(excerpts || {})) {
        editionFor(id).excerpts = rangeNumbers(`${first}-${last}`).map((issue) => ({ label: String(issue), number: issue, missing }));
      }
      for (const { id, ...part } of split) {
        const edition = editionFor(id);
        (edition.excerpts ||= []).push(part);
      }
      examined.add(editionId);
    }
    if (!name) {
      if (!excerpts && !split.length && regularSeries.test(`${book.title} ${book.line}`)) unlinkedOwnedBooks.push(book);
      continue;
    }
    const run = series.get(runKey(canonicalRunNames.get(name) || name, volume));
    if (!run || !label || split.some((part) => part.id === run.id && part.label === label)) continue;
    const baseLabel = label.replace(/\.NOW$/i, "");
    editionFor(run.id).issues.push({ label: baseLabel, number: baseLabel === String(number) ? number : null });
  }
  return { ownedBooks: Object.fromEntries([...byRun].map(([id, editions]) => [id, [...editions.values()]])), unlinkedOwnedBooks };
}

function safeSource(value, cover = false) {
  const match = String(value || "").match(/^https:\/\/(?:www\.)?(panini\.es|fichas\.universomarvel\.com|sddistribuciones\.com|whakoom\.com)(\/[^\s<>"'\\]*)$/i);
  if (!match) return "";
  if (!cover) return match[0].split(/[?#]/, 1)[0];
  return /\/(?:media\/catalog\/product|esp\/portadas)\//i.test(match[2]) ? match[0].split(/[?#]/, 1)[0] : "";
}

function editionKey(book) {
  const sku = book.source.match(/-([a-z]+\d+)[a-z]?-es01\.html$/i)?.[1];
  return book.isbn?.replace(/[^\dX]/g, "") || sku || book.source;
}

function titleKey(book) {
  return normalizeText(book.title).replace(/^(?:marvel (?:gold|heroes|omnibus)|biblioteca marvel omnibus) /, "");
}

function matchEditions(book, alternative) {
  return book.source === alternative.source || editionKey(book) === editionKey(alternative)
    || (book.line === alternative.line && titleKey(book) === titleKey(alternative));
}

function aliasesFor(runs) {
  const aliases = new Map();
  for (const run of runs) {
    const english = run.name.toLowerCase().replace(/^the /, "");
    aliases.set(english, [...aliases.get(english) || [], run]);
    if (run.id === "spectacular") aliases.set("peter parker, the spectacular spider-man", [run]);
    if (run.id === "spectacular-spider-man-annual-1") {
      aliases.set("peter parker, the spectacular spider-man annual", [run]);
      aliases.set("peter parker, the spectacular annual", [run]);
    }
    if (run.id === "spider") aliases.set("peter parker, spider-man", [run]);
    if (run.id === "marvel-knights-spider-man-1") aliases.set("marvel knights: spider-man", [run]);
  }
  const literal = (name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const titles = [...aliases.keys()].sort((a, b) => b.length - a.length).map(literal).join("|");
  const pattern = new RegExp(`(?:^\\s*(?:(?:contiene|con|incluye)\\s+)?|[,;]\\s*|\\sy\\s+)(?:the\\s+)?(${titles})(?=\\s|$|[(:,])`, "gi");
  return { aliases, pattern };
}

const issueItem = "#?-?\\d{1,4}(?![\\da-z]|\\.[\\da-z])";
const issueSpan = `${issueItem}(?:\\s*(?:-|a)\\s*${issueItem})?`;
const issueList = `${issueSpan}(?:\\s*(?:,|\\by\\b|\\band\\b)\\s*${issueSpan})*`;
const trailingAnnual = new RegExp(`^(?:${issueList}\\s*(?:,|\\by\\b|\\band\\b)?\\s*)?annuals?\\s+`, "i");

function extractNumbers(text) {
  const match = text.match(new RegExp(`^\\s*(${issueList})(?!\\s*[-(/]|[\\da-z]|\\.[\\da-z])`, "i"));
  if (!match) return [];
  return rangeNumbers(match[1].replace(/#/g, "").replace(/\s*(?:,|\by\b|\band\b)\s*/gi, ",").replace(/\s*(?:-|\ba\b)\s*/gi, "-"));
}

function collectIssues(product, lookup) {
  const mapped = new Map();
  for (const part of product.containsRaw.toLowerCase().replace(/[–—]/g, "-").split(";")) {
    const fullOnly = part.split(/\b(?:material|extractos?|fragmentos?|historias?) (?:de|procedente de)\b/i, 1)[0];
    for (const match of fullOnly.matchAll(lookup.pattern)) {
      let tail = fullOnly.slice(match.index + match[0].length).trim();
      const year = tail.match(/^\((\d{4})\)\s*/);
      if (year) tail = tail.slice(year[0].length);
      const volume = tail.match(/^(?:vol(?:ume)?\.?|v\.?)\s*(\d+)\s*[,.:]?\s*/);
      if (volume) tail = tail.slice(volume[0].length);
      const name = match[1];
      const annual = / annual$/.test(name);
      const storeIssues = (title, numbersText, isAnnual, shorthand = false) => {
        const numbers = extractNumbers(isAnnual
          ? numbersText.replace(/['’‘](\d{2})(?!\d)/g, (_, digits) => `${Number(digits) >= 60 ? 19 : 20}${digits}`)
          : numbersText);
        if (!numbers.length) return;
        const candidates = (lookup.aliases.get(title) || []).filter((run) =>
          (shorthand || !year || run.year === Number(year[1])) &&
          (shorthand || !volume || run.volume === Number(volume[1])) &&
          numbers.every((issue) => run.numbers.includes(issue) && (run.dates.get(issue) || "") <= product.date));
        if (candidates.length !== 1) return;
        const run = candidates[0];
        mapped.set(run.id, new Set([...(mapped.get(run.id) || []), ...numbers]));
      };
      storeIssues(name, tail, annual);
      const suffix = tail.match(trailingAnnual);
      if (suffix) storeIssues(`${name} annual`, tail.slice(suffix[0].length), true, true);
    }
  }
  return Object.fromEntries([...mapped].map(([id, issues]) => [id, [...issues].sort((a, b) => a - b).join(",")]));
}

function prepareProducts(products) {
  return products.flatMap((product) => {
    const source = safeSource(product.productUrl);
    const cover = safeSource(product.coverImageUrl, true);
    const fullTitle = `${product.title} ${source}`;
    const minimumPages = namedIntegral.test(fullTitle) ? 240 : 400;
    if (!source || !isoDay.test(product.date) || !product.containsRaw.trim() || product.pages < minimumPages
        || !/carton[eé]|tapa dura|hardcover/i.test(product.formatLabel)) return [];
    const line = /marvel gold|-sclam\d/i.test(fullTitle) ? "Marvel Gold"
      : /marvel h[eé]roes|-sclmh\d/i.test(fullTitle) ? "Marvel Héroes"
        : /omnibus|-somni\d/i.test(fullTitle) ? "Marvel Omnibus" : product.formatLabel;
    return [{ ...product, source, cover, line }];
  });
}

function readManualBooks(dataDir, runs) {
  const filename = path.join(dataDir, "spider-collected-overrides.json");
  if (!fs.existsSync(filename)) return [];
  const manual = JSON.parse(fs.readFileSync(filename, "utf8"));
  if (!Array.isArray(manual)) throw new Error("El inventario manual de tomos debe ser una lista.");
  return manual.map((book) => {
    const source = safeSource(book.source);
    const issues = book.issues || {};
    const validIssues = Object.keys(issues).length && Object.entries(issues).every(([id, spec]) => {
      const run = runs.find((item) => item.id === id);
      return run && typeof spec === "string" && /^-?\d{1,4}(?:--?\d{1,4})?(?:,-?\d{1,4}(?:--?\d{1,4})?)*$/.test(spec)
        && rangeNumbers(spec).length > 0 && rangeNumbers(spec).every((issue) => run.numbers.includes(issue));
    });
    if (!source || typeof book.title !== "string" || !book.title.trim() || !isoDay.test(book.date) || !validIssues) {
      throw new Error("Una ficha manual contiene datos de edición o números USA inválidos.");
    }
    return { title: book.title, source, cover: safeSource(book.cover, true), issues, date: book.date,
      isbn: String(book.isbn || ""), line: String(book.line || "Panini"), pages: Number(book.pages) || 0 };
  });
}

function getCollectedCoverage(db, dataDir, now = new Date()) {
  const asOf = spanishToday.format(now);
  const ownedRows = db.listOwnedCollectedIssues();
  const relatedOwnedIssues = new Set(ownedRows.filter((row) => row.series && ownedCrossoverRuns.has(runKey(row.series, row.volume)))
    .map((row) => `${runKey(row.series, row.volume)}@${row.label}`));
  const runs = collectRuns(db.listCatalogIssuesForPaniniMatching(), asOf, relatedOwnedIssues);
  const lookup = aliasesFor(runs);
  const products = prepareProducts(db.listCollectedPaniniProducts());
  const books = readManualBooks(dataDir, runs);
  for (const seed of collectedBooks) {
    if (books.some((book) => matchEditions(book, seed))) continue;
    const exact = products.find((item) => item.source === seed.source);
    const product = exact || products.find((item) => matchEditions(item, seed));
    books.push(product ? { ...seed, date: exact?.date || seed.date || product.date,
      cover: product.cover || seed.cover, isbn: product.isbn, pages: product.pages } : seed);
  }
  for (const product of products) {
    if (editionKey(product) === "9788490242575" || /-sclmh044-es01\.html$/i.test(product.source)) continue;
    if (!collectedLine.test(`${product.title} ${product.source}`) || books.some((book) => matchEditions(book, product))) continue;
    const issues = collectIssues(product, lookup);
    if (Object.keys(issues).length) {
      const official = products.find((item) => /\/\/www\.panini\.es\//i.test(item.source) && matchEditions(item, product));
      const { title, line, date, pages, source, cover, isbn } = official || product;
      books.push({ title, line, date, pages, source, cover: cover || product.cover, isbn, issues });
    }
  }
  const groups = families.map(([id, title, reading, source, filterTitle]) => ({ id, title, reading, source, filterTitle }));
  return { asOf: asOf < collectedAsOf ? collectedAsOf : asOf, groups, books,
    ...collectOwnedBooks(ownedRows, runs),
    plans: estimateSharedCollections(runs.filter((run) => !run.annual), books.filter((book) => !book.readingReference), asOf, rangeNumbers),
    runs: runs.map(({ dates, year, name, ...run }) => ({ ...run, cloneReplacement: cloneReplacements.includes(run.id) })) };
}

module.exports = { getCollectedCoverage };
