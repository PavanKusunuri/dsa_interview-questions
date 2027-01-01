function oddString(words) {
  const groups = new Map();
  for (const w of words) {
    const key = [...w].slice(1).map((c, i) => c.charCodeAt(0) - w.charCodeAt(i)).join(',');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()].find((g) => g.length === 1)[0];
}

module.exports = { oddString };
