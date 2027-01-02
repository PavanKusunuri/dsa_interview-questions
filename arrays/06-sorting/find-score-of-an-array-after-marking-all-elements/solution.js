function findScore(nums) {
  const marked = new Array(nums.length).fill(false);
  let score = 0;
  for (const i of nums.map((_, i) => i).sort((a, b) => nums[a] - nums[b] || a - b)) {
    if (marked[i]) continue;
    score += nums[i];
    marked[i - 1] = marked[i + 1] = true;
  }
  return score;
}

module.exports = { findScore };
