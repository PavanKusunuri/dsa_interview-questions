function diagonalPrime(nums) {
  const n = nums.length;
  const isPrime = (x) => {
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
    return x > 1;
  };
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (const x of [nums[i][i], nums[i][n - 1 - i]]) if (x > best && isPrime(x)) best = x;
  }
  return best;
}

module.exports = { diagonalPrime };
