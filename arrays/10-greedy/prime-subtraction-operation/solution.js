function primeSubOperation(nums) {
  const primes = [];
  for (let p = 2; p < 1000; p++) if (primes.every((d) => p % d)) primes.push(p);
  let previous = 0;
  for (const x of nums) {
    if (x <= previous) return false;
    let best = 0;
    for (const p of primes) {
      if (p >= x - previous) break;
      best = p;
    }
    previous = x - best;
  }
  return true;
}

module.exports = { primeSubOperation };
