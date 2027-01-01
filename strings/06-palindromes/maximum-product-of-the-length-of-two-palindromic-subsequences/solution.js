function maxPalindromeProduct(s) {
  const sizes = [];
  for (let mask = 1; mask < 1 << s.length; mask++) {
    const sub = [...s].filter((_, i) => (mask >> i) & 1);
    if (sub.every((c, i) => c === sub[sub.length - 1 - i])) sizes.push([mask, sub.length]);
  }
  let best = 0;
  for (const [a, n] of sizes) {
    for (const [b, m] of sizes) {
      if (!(a & b)) best = Math.max(best, n * m);
    }
  }
  return best;
}

module.exports = { maxPalindromeProduct };
