function maximumLengthThrice(s) {
  const runs = new Map();
  for (let i = 0, j = 0; i < s.length; i = j) {
    while (s[j] === s[i]) j++;
    const top = runs.get(s[i]) ?? [0, 0, 0];
    top.push(j - i);
    top.sort((a, b) => b - a);
    top.pop();
    runs.set(s[i], top);
  }
  const best = Math.max(...[...runs.values()].map(([a, b, c]) => Math.max(a - 2, Math.min(a - 1, b), c)));
  return best > 0 ? best : -1;
}

module.exports = { maximumLengthThrice };
