function maxAlternatingSum(nums, k) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  const rising = new Array(top + 1).fill(0);
  const falling = new Array(top + 1).fill(0);
  const update = (tree, i, value) => {
    for (; i <= top; i += i & -i) tree[i] = Math.max(tree[i], value);
  };
  const query = (tree, i) => {
    let best = 0;
    for (; i > 0; i &= i - 1) best = Math.max(best, tree[i]);
    return best;
  };
  const ended = [];
  let best = 0;
  nums.forEach((x, i) => {
    if (i >= k) {
      const [up, down] = ended[i - k];
      const v = nums[i - k];
      update(falling, v, down);
      update(rising, top + 1 - v, up);
    }
    const up = x + query(falling, x - 1);
    const down = x + query(rising, top - x);
    ended.push([up, down]);
    best = Math.max(best, up, down);
  });
  return best;
}

module.exports = { maxAlternatingSum };
