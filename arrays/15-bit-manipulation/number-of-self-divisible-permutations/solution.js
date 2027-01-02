const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function selfDivisiblePermutationCount(n) {
  const ways = new Array(1 << n).fill(0);
  ways[0] = 1;
  for (let mask = 0; mask < (1 << n) - 1; mask++) {
    let position = 1;
    for (let rest = mask; rest; rest &= rest - 1) position++;
    for (let v = 0; v < n; v++) {
      if (!((mask >> v) & 1) && gcd(v + 1, position) === 1) ways[mask | (1 << v)] += ways[mask];
    }
  }
  return ways[(1 << n) - 1];
}

module.exports = { selfDivisiblePermutationCount };
