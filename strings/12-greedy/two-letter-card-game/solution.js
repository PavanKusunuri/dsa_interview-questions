function twoLetterCardScore(deck, x) {
  const first = new Map();
  const second = new Map();
  let both = 0;
  const add = (map, c) => map.set(c, (map.get(c) ?? 0) + 1);
  for (const [a, b] of deck) {
    if (a === x && b === x) both++;
    else if (a === x) add(first, b);
    else if (b === x) add(second, a);
  }
  const summary = (group) => {
    const values = [...group.values()];
    return [values.reduce((p, q) => p + q, 0), Math.max(0, ...values)];
  };
  const a = summary(first);
  const b = summary(second);
  const pairs = ([total, most], extra) =>
    Math.min(Math.floor((total + extra) / 2), total + extra - Math.max(most, extra));
  let best = 0;
  for (let k = 0; k <= both; k++) best = Math.max(best, pairs(a, k) + pairs(b, both - k));
  return best;
}

module.exports = { twoLetterCardScore };
