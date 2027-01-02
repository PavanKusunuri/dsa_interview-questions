function maximumWidth(planks) {
  const count = new Map();
  for (const x of planks) count.set(x, (count.get(x) ?? 0) + 1);
  const values = [...count.keys()];
  const width = new Map(count);
  const add = (h, n) => width.set(h, (width.get(h) ?? 0) + n);
  for (let i = 0; i < values.length; i++) {
    const a = values[i];
    add(2 * a, Math.floor(count.get(a) / 2));
    for (let j = i + 1; j < values.length; j++) add(a + values[j], Math.min(count.get(a), count.get(values[j])));
  }
  let best = 0;
  for (const w of width.values()) best = Math.max(best, w);
  return best;
}

module.exports = { maximumWidth };
