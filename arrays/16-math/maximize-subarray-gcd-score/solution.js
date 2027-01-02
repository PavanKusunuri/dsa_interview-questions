const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function maxGCDScore(nums, k) {
  const twos = nums.map((x) => x & -x);
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    let g = 0;
    let fewest = Infinity;
    let count = 0;
    for (let j = i; j < nums.length; j++) {
      g = gcd(g, nums[j]);
      if (twos[j] < fewest) {
        fewest = twos[j];
        count = 1;
      } else if (twos[j] === fewest) count++;
      best = Math.max(best, g * (j - i + 1) * (count <= k ? 2 : 1));
    }
  }
  return best;
}

module.exports = { maxGCDScore };
