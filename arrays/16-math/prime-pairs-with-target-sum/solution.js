function findPrimePairs(n) {
  const prime = new Array(n + 1).fill(true);
  prime[0] = prime[1] = false;
  for (let p = 2; p * p <= n; p++) {
    if (prime[p]) for (let m = p * p; m <= n; m += p) prime[m] = false;
  }
  const pairs = [];
  for (let x = 2; x <= n / 2; x++) if (prime[x] && prime[n - x]) pairs.push([x, n - x]);
  return pairs;
}

module.exports = { findPrimePairs };
