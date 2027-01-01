function isItPossible(word1, word2) {
  const tally = (s) => {
    const count = new Map();
    for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
    return count;
  };
  const a = tally(word1);
  const b = tally(word2);
  const swapped = (count, out, into) => {
    const next = new Map(count);
    next.set(out, next.get(out) - 1);
    if (!next.get(out)) next.delete(out);
    next.set(into, (next.get(into) ?? 0) + 1);
    return next.size;
  };
  return [...a.keys()].some((x) => [...b.keys()].some((y) => swapped(a, x, y) === swapped(b, y, x)));
}

module.exports = { isItPossible };
