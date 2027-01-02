const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function totalStrength(strength) {
  const M = 1000000007;
  const n = strength.length;
  const pp = [0];
  let prefix = 0;
  for (let i = 0; i <= n; i++) {
    pp.push((pp[i] + prefix) % M);
    if (i < n) prefix = (prefix + strength[i]) % M;
  }
  const stack = [];
  let total = 0;
  for (let i = 0; i <= n; i++) {
    const x = i < n ? strength[i] : 0;
    while (stack.length && strength[stack[stack.length - 1]] >= x) {
      const j = stack.pop();
      const left = stack.length ? stack[stack.length - 1] : -1;
      const after = mulmod((pp[i + 1] - pp[j + 1] + M) % M, j - left);
      const before = mulmod((pp[j + 1] - pp[left + 1] + M) % M, i - j);
      total = (total + mulmod(strength[j], (after - before + M) % M)) % M;
    }
    stack.push(i);
  }
  return total;
}

module.exports = { totalStrength };
