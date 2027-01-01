function minimizeConcatenatedLength(words) {
  let best = new Map([[words[0][0] + words[0].slice(-1), words[0].length]]);
  for (const w of words.slice(1)) {
    const next = new Map();
    const offer = (key, total) => next.set(key, Math.min(total, next.get(key) ?? Infinity));
    for (const [[first, last], length] of best) {
      offer(first + w[w.length - 1], length + w.length - (last === w[0] ? 1 : 0));
      offer(w[0] + last, length + w.length - (w[w.length - 1] === first ? 1 : 0));
    }
    best = next;
  }
  return Math.min(...best.values());
}

module.exports = { minimizeConcatenatedLength };
