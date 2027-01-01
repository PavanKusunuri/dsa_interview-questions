function minimumDistance(word) {
  const distance = (a, b) =>
    Math.abs(Math.floor(a / 6) - Math.floor(b / 6)) + Math.abs((a % 6) - (b % 6));
  const codes = [...word].map((c) => c.charCodeAt(0) - 65);
  const saved = new Array(26).fill(0);
  let total = 0;
  for (let i = 1; i < codes.length; i++) {
    const a = codes[i - 1];
    const b = codes[i];
    const step = distance(a, b);
    total += step;
    saved[a] = Math.max(...saved.map((value, k) => value + step - distance(k, b)));
  }
  return total - Math.max(...saved);
}

module.exports = { minimumDistance };
