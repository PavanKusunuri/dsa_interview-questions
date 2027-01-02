function countPairs(nums) {
  const seen = new Map();
  let total = 0;
  for (const x of nums) {
    const digits = [...String(x).padStart(7, '0')];
    const variants = new Set([x]);
    for (let i = 0; i < 7; i++) {
      for (let j = i + 1; j < 7; j++) {
        [digits[i], digits[j]] = [digits[j], digits[i]];
        variants.add(Number(digits.join('')));
        [digits[i], digits[j]] = [digits[j], digits[i]];
      }
    }
    for (const v of variants) total += seen.get(v) ?? 0;
    seen.set(x, (seen.get(x) ?? 0) + 1);
  }
  return total;
}

module.exports = { countPairs };
