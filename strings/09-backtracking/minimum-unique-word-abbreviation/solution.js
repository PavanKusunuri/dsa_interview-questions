function minAbbreviation(target, dictionary) {
  const m = target.length;
  const differences = new Set();
  for (const word of dictionary) {
    if (word.length !== m) continue;
    let d = 0;
    for (let i = 0; i < m; i++) if (word[i] !== target[i]) d |= 1 << i;
    differences.add(d);
  }
  const masks = [...differences];
  const build = (mask) => {
    const parts = [];
    let skipped = 0;
    for (let i = 0; i < m; i++) {
      if ((mask >> i) & 1) {
        if (skipped) parts.push(String(skipped));
        parts.push(target[i]);
        skipped = 0;
      } else skipped++;
    }
    if (skipped) parts.push(String(skipped));
    return parts;
  };
  let best = null;
  for (let mask = 0; mask < 1 << m; mask++) {
    if (!masks.every((d) => mask & d)) continue;
    const parts = build(mask);
    if (best === null || parts.length < best.length) best = parts;
  }
  return best.join('');
}

module.exports = { minAbbreviation };
