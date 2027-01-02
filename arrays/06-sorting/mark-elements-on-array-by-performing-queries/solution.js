function unmarkedSumArray(nums, queries) {
  const order = nums.map((_, i) => i).sort((a, b) => nums[a] - nums[b] || a - b);
  const marked = new Array(nums.length).fill(false);
  let total = nums.reduce((a, b) => a + b, 0);
  let at = 0;
  const mark = (i) => {
    marked[i] = true;
    total -= nums[i];
  };
  return queries.map(([index, k]) => {
    if (!marked[index]) mark(index);
    while (k && at < order.length) {
      const i = order[at++];
      if (marked[i]) continue;
      mark(i);
      k--;
    }
    return total;
  });
}

module.exports = { unmarkedSumArray };
