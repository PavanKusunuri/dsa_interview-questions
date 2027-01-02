function minOperations(nums) {
  const top = 100100;
  const prime = new Array(top).fill(true);
  prime[0] = prime[1] = false;
  for (let p = 2; p * p < top; p++) {
    if (prime[p]) for (let m = p * p; m < top; m += p) prime[m] = false;
  }
  const ahead = new Array(top).fill(0);
  for (let x = top - 2; x >= 0; x--) ahead[x] = prime[x] ? 0 : ahead[x + 1] + 1;
  return nums.reduce((total, x, i) => {
    if (i % 2 === 0) return total + ahead[x];
    if (!prime[x]) return total;
    return total + (x === 2 ? 2 : 1);
  }, 0);
}

module.exports = { minOperations };
