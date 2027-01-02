function lexicographicallySmallestArray(nums, limit) {
  const order = nums.map((_, i) => i).sort((a, b) => nums[a] - nums[b]);
  const result = new Array(nums.length).fill(0);
  let start = 0;
  for (let end = 1; end <= order.length; end++) {
    if (end < order.length && nums[order[end]] - nums[order[end - 1]] <= limit) continue;
    const group = order.slice(start, end);
    [...group].sort((a, b) => a - b).forEach((i, at) => (result[i] = nums[group[at]]));
    start = end;
  }
  return result;
}

module.exports = { lexicographicallySmallestArray };
