function findLexSmallestString(s, a, b) {
  const seen = new Set([s]);
  const queue = [s];
  let best = s;
  for (let head = 0; head < queue.length; head++) {
    const current = queue[head];
    if (current < best) best = current;
    const added = [...current].map((c, i) => (i % 2 ? (Number(c) + a) % 10 : c)).join('');
    for (const next of [added, current.slice(-b) + current.slice(0, -b)]) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return best;
}

module.exports = { findLexSmallestString };
