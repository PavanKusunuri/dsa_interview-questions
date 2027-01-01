function sumOfLargestPrimes(s) {
  const isPrime = (x) => {
    if (x < 2) return false;
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
    return true;
  };
  const values = new Set();
  for (let i = 0; i < s.length; i++) {
    for (let j = i + 1; j <= s.length; j++) values.add(Number(s.slice(i, j)));
  }
  return [...values]
    .filter(isPrime)
    .sort((a, b) => b - a)
    .slice(0, 3)
    .reduce((a, b) => a + b, 0);
}

module.exports = { sumOfLargestPrimes };
