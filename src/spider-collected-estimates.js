function estimateSharedCollections(runs, books, asOf, expand) {
  const known = new Map(runs.map((run) => [run.id, new Set()]));
  const precedents = books.flatMap((book) => {
    const members = [];
    let size = 0;
    for (const [id, ranges] of Object.entries(book.issues)) {
      if (!known.has(id)) continue;
      const numbers = expand(ranges);
      const covered = known.get(id);
      for (const number of numbers) covered.add(number);
      members.push(id);
      size += numbers.length;
    }
    return members.length > 1 && (!book.date || book.date <= asOf)
      ? [{ title: book.title, source: book.source, members, size }] : [];
  });
  const byYear = new Map();
  for (const run of runs) {
    for (const number of run.numbers) {
      const date = run.dates.get(number);
      if (!date || known.get(run.id).has(number)) continue;
      const year = date.slice(0, 4);
      if (!byYear.has(year)) byYear.set(year, new Map());
      const remaining = byYear.get(year);
      if (!remaining.has(run.id)) remaining.set(run.id, []);
      remaining.get(run.id).push(number);
    }
  }

  const candidates = new Map();
  for (const [year, remaining] of [...byYear].sort(([a], [b]) => a.localeCompare(b))) {
    const compatible = precedents
      .map((precedent) => precedent.members.filter((id) => remaining.has(id)).sort())
      .filter((members) => members.length > 1)
      .sort((a, b) => b.length - a.length || a.join().localeCompare(b.join()));
    for (const members of compatible) {
      // An issue may belong to one proposed combination, even when multiple precedents overlap.
      if (!members.every((id) => remaining.has(id))) continue;
      const key = members.join(",");
      if (!candidates.has(key)) candidates.set(key, { members, years: [], issues: Object.fromEntries(members.map(id => [id, []])) });
      const candidate = candidates.get(key);
      candidate.years.push(year);
      for (const id of members) {
        candidate.issues[id].push(...remaining.get(id));
        remaining.delete(id);
      }
    }
  }

  return [...candidates.values()].map((candidate) => {
    const samples = precedents.filter((book) => candidate.members.every((id) => book.members.includes(id)));
    const issues = Object.fromEntries(Object.entries(candidate.issues).map(([id, numbers]) =>
      [id, numbers.sort((left, right) => left - right)]));
    const size = Object.values(issues).reduce((sum, numbers) => sum + numbers.length, 0);
    const thickness = samples.map((book) => book.size);
    return {
      ...candidate,
      issues,
      size,
      estimate: [Math.ceil(size / Math.max(...thickness)), Math.ceil(size / Math.min(...thickness))],
      precedents: samples.map(({ title, source, size }) => ({ title, source, size }))
    };
  }).sort((a, b) => b.size - a.size);
}

module.exports = { estimateSharedCollections };
