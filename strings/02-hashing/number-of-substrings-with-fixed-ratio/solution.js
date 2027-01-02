function fixedRatio(s, num1, num2) {
  const seen = new Map([[0, 1]]);
  let key = 0;
  let total = 0;
  for (const c of s) {
    key += c === '0' ? num2 : -num1;
    total += seen.get(key) ?? 0;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  return total;
}

module.exports = { fixedRatio };
