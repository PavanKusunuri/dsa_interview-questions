function findNumberOfLIS(nums) {
  const n = nums.length;
  const length = new Array(n).fill(1);
  const ways = new Array(n).fill(1);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] >= nums[i]) continue;
      if (length[j] + 1 > length[i]) {
        length[i] = length[j] + 1;
        ways[i] = ways[j];
      } else if (length[j] + 1 === length[i]) ways[i] += ways[j];
    }
  }
  const longest = Math.max(...length);
  return ways.reduce((total, w, i) => total + (length[i] === longest ? w : 0), 0);
}

module.exports = { findNumberOfLIS };
