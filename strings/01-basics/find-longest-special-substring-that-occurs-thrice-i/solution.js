function maximumLengthThriceSmall(s) {
  const count = new Map();
  let best = -1;
  for (let i = 0; i < s.length; i++) {
    for (let j = i; s[j] === s[i]; j++) {
      const key = s.slice(i, j + 1);
      count.set(key, (count.get(key) ?? 0) + 1);
      if (count.get(key) >= 3) best = Math.max(best, key.length);
    }
  }
  return best;
}

module.exports = { maximumLengthThriceSmall };
