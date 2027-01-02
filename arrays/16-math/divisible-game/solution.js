function divisibleGame(nums) {
  const primes = new Set();
  for (let x of new Set(nums)) {
    for (let d = 2; d * d <= x; d++) {
      if (x % d) continue;
      primes.add(d);
      while (x % d === 0) x /= d;
    }
    if (x > 1) primes.add(x);
  }
  let best = primes.size ? -Infinity : -1;
  let k = 2;
  for (const p of [...primes].sort((a, b) => a - b)) {
    let running = 0;
    let top = -Infinity;
    for (const x of nums) {
      running = (x % p ? -x : x) + Math.max(running, 0);
      if (running > top) top = running;
    }
    if (top > best) {
      best = top;
      k = p;
    }
  }
  const MOD = 1000000007;
  return (((best * k) % MOD) + MOD) % MOD;
}

module.exports = { divisibleGame };
