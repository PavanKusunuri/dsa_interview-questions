function distinctPrimeFactors(nums) {
  const primes = new Set();
  for (let x of new Set(nums)) {
    for (let p = 2; p * p <= x; p++) {
      while (x % p === 0) {
        primes.add(p);
        x /= p;
      }
    }
    if (x > 1) primes.add(x);
  }
  return primes.size;
}

module.exports = { distinctPrimeFactors };
