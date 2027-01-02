function largestPrime(n) {
  const composite = new Array(n + 1).fill(false);
  let total = 0;
  let best = 0;
  const sums = [];
  for (let p = 2; p <= n; p++) {
    if (composite[p]) continue;
    for (let m = p * p; m <= n; m += p) composite[m] = true;
    total += p;
    if (total <= n) sums.push(total);
  }
  for (const s of sums) if (!composite[s]) best = s;
  return best;
}

module.exports = { largestPrime };
