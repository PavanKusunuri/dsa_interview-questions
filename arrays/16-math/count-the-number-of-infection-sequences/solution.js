const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function numberOfSequence(n, sick) {
  const factorial = [1];
  for (let i = 1; i <= n; i++) factorial.push(mulmod(factorial[i - 1], i));
  const inverse = (x) => {
    let result = 1;
    for (let e = MOD - 2; e > 0; e = Math.floor(e / 2)) {
      if (e % 2) result = mulmod(result, x);
      x = mulmod(x, x);
    }
    return result;
  };
  const inner = sick.slice(1).map((x, i) => x - sick[i] - 1);
  let result = factorial[n - sick.length];
  for (const g of [sick[0], n - 1 - sick[sick.length - 1], ...inner]) result = mulmod(result, inverse(factorial[g]));
  for (const g of inner) for (let i = 1; i < g; i++) result = mulmod(result, 2);
  return result;
}

module.exports = { numberOfSequence };
