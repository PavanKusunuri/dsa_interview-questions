function primeSubarray(nums, k) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  const prime = new Array(top + 1).fill(true);
  prime[0] = prime[1] = false;
  for (let p = 2; p * p <= top; p++) {
    if (prime[p]) for (let m = p * p; m <= top; m += p) prime[m] = false;
  }
  const low = [];
  const high = [];
  let lowHead = 0;
  let highHead = 0;
  let total = 0;
  let left = 0;
  let last = -1;
  let second = -1;
  nums.forEach((x, i) => {
    if (prime[x]) {
      [last, second] = [i, last];
      while (low.length > lowHead && nums[low[low.length - 1]] >= x) low.pop();
      low.push(i);
      while (high.length > highHead && nums[high[high.length - 1]] <= x) high.pop();
      high.push(i);
      while (nums[high[highHead]] - nums[low[lowHead]] > k) {
        left = Math.min(low[lowHead], high[highHead]) + 1;
        while (low[lowHead] < left) lowHead++;
        while (high[highHead] < left) highHead++;
      }
    }
    total += Math.max(0, second - left + 1);
  });
  return total;
}

module.exports = { primeSubarray };
