function equalDigitFrequency(s) {
  const found = new Set();
  for (let i = 0; i < s.length; i++) {
    const count = new Map();
    let most = 0;
    for (let j = i; j < s.length; j++) {
      const value = (count.get(s[j]) ?? 0) + 1;
      count.set(s[j], value);
      most = Math.max(most, value);
      if (most * count.size === j - i + 1) found.add(s.slice(i, j + 1));
    }
  }
  return found.size;
}

module.exports = { equalDigitFrequency };
