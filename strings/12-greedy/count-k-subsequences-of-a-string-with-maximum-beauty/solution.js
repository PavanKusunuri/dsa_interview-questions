function countKSubsequencesWithMaxBeauty(s, k) {
  const mod = 1000000007n;
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  const freq = Object.values(count).sort((a, b) => b - a);
  if (k > freq.length) return 0;
  const cut = freq[k - 1];
  const above = freq.filter((f) => f > cut);
  const need = k - above.length;
  const tied = freq.filter((f) => f === cut).length;
  let result = 1n;
  for (let i = 0; i < need; i++) result = (result * BigInt(tied - i)) / BigInt(i + 1);
  for (let i = 0; i < need; i++) result = (result * BigInt(cut)) % mod;
  for (const f of above) result = (result * BigInt(f)) % mod;
  return Number(result % mod);
}

module.exports = { countKSubsequencesWithMaxBeauty };
