function minimumSubarraySplit(nums) {
  const primes = (x) => {
    const found = [];
    for (let p = 2; p * p <= x; p++) {
      if (x % p) continue;
      found.push(p);
      while (x % p === 0) x /= p;
    }
    if (x > 1) found.push(x);
    return found;
  };
  const startCost = new Map();
  let parts = 0;
  for (const x of nums) {
    const factors = primes(x);
    for (const p of factors) startCost.set(p, Math.min(startCost.get(p) ?? Infinity, parts));
    parts = Math.min(Infinity, ...factors.map((p) => startCost.get(p))) + 1;
  }
  return parts < Infinity ? parts : -1;
}

module.exports = { minimumSubarraySplit };
