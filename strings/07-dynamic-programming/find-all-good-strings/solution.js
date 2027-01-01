function findGoodStrings(n, s1, s2, evil) {
  const mod = 1000000007;
  const m = evil.length;
  const fail = new Array(m).fill(0);
  for (let i = 1, k = 0; i < m; i++) {
    while (k && evil[i] !== evil[k]) k = fail[k - 1];
    if (evil[i] === evil[k]) k++;
    fail[i] = k;
  }
  const next = Array.from({ length: m }, (_, state) =>
    Array.from({ length: 26 }, (_, code) => {
      const c = String.fromCharCode(97 + code);
      let k = state;
      while (k && evil[k] !== c) k = fail[k - 1];
      return k + (evil[k] === c ? 1 : 0);
    })
  );
  const memo = new Int32Array(n * m * 4).fill(-1);
  const count = (i, state, low, high) => {
    if (state === m) return 0;
    if (i === n) return 1;
    const key = (i * m + state) * 4 + low * 2 + high;
    if (memo[key] >= 0) return memo[key];
    const first = low ? s1.charCodeAt(i) - 97 : 0;
    const last = high ? s2.charCodeAt(i) - 97 : 25;
    let total = 0;
    for (let c = first; c <= last; c++) {
      total += count(i + 1, next[state][c], low && c === first ? 1 : 0, high && c === last ? 1 : 0);
    }
    memo[key] = total % mod;
    return memo[key];
  };
  return count(0, 0, 1, 1);
}

module.exports = { findGoodStrings };
