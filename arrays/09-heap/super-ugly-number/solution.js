function nthSuperUglyNumber(n, primes) {
  const ugly = [1];
  const next = new Array(primes.length).fill(0);
  const candidate = [...primes];
  while (ugly.length < n) {
    const value = Math.min(...candidate);
    ugly.push(value);
    for (let i = 0; i < primes.length; i++) {
      if (candidate[i] === value) candidate[i] = primes[i] * ugly[++next[i]];
    }
  }
  return ugly[n - 1];
}

module.exports = { nthSuperUglyNumber };
