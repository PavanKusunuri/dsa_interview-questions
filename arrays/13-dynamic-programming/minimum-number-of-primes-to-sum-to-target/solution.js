function minNumberOfPrimes(n, m) {
  const primes = [];
  for (let x = 2; primes.length < m && x <= n; x++) if (primes.every((p) => x % p)) primes.push(x);
  const best = new Array(n + 1).fill(Infinity);
  best[0] = 0;
  for (const p of primes) for (let s = p; s <= n; s++) best[s] = Math.min(best[s], best[s - p] + 1);
  return best[n] < Infinity ? best[n] : -1;
}

module.exports = { minNumberOfPrimes };
