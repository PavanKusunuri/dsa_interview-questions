function lengthAfterGeneralTransformations(s, t, nums) {
  const mod = 1000000007;
  const times = (a, b) => (((a * (b >>> 15)) % mod) * 32768 + a * (b & 32767)) % mod;
  let step = Array.from({ length: 26 }, () => new Array(26).fill(0));
  nums.forEach((k, i) => {
    for (let d = 1; d <= k; d++) step[i][(i + d) % 26]++;
  });
  let vector = new Array(26).fill(0);
  for (const c of s) vector[c.charCodeAt(0) - 97]++;
  const multiply = (a, b) =>
    a.map((row) => {
      const out = new Array(26).fill(0);
      row.forEach((x, k) => {
        if (!x) return;
        for (let j = 0; j < 26; j++) out[j] = (out[j] + times(x, b[k][j])) % mod;
      });
      return out;
    });
  while (t > 0) {
    if (t % 2) vector = multiply([vector], step)[0];
    t = Math.floor(t / 2);
    if (t) step = multiply(step, step);
  }
  return vector.reduce((a, b) => (a + b) % mod, 0);
}

module.exports = { lengthAfterGeneralTransformations };
