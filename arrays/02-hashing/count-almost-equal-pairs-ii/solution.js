function countPairs(nums) {
  const neighbours = (words) => {
    const grown = new Set(words);
    for (const word of words) {
      const digits = [...word];
      for (let i = 0; i < 7; i++) {
        for (let j = i + 1; j < 7; j++) {
          if (digits[i] === digits[j]) continue;
          [digits[i], digits[j]] = [digits[j], digits[i]];
          grown.add(digits.join(''));
          [digits[i], digits[j]] = [digits[j], digits[i]];
        }
      }
    }
    return grown;
  };
  const seen = new Map();
  let total = 0;
  for (const x of nums) {
    const word = String(x).padStart(7, '0');
    for (const v of neighbours(neighbours([word]))) total += seen.get(v) ?? 0;
    seen.set(word, (seen.get(word) ?? 0) + 1);
  }
  return total;
}

module.exports = { countPairs };
