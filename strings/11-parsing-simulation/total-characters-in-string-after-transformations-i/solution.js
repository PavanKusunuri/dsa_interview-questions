function lengthAfterTransformations(s, t) {
  const mod = 1000000007;
  const count = new Array(26).fill(0);
  for (const c of s) count[c.charCodeAt(0) - 97]++;
  for (let step = 0; step < t; step++) {
    const z = count.pop();
    count.unshift(z);
    count[1] = (count[1] + z) % mod;
  }
  return count.reduce((a, b) => (a + b) % mod, 0);
}

module.exports = { lengthAfterTransformations };
