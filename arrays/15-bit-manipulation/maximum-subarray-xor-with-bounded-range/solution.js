function maxXor(nums, k) {
  const children = [[0, 0]];
  const alive = [0];
  const change = (value, step) => {
    let node = 0;
    for (let bit = 14; bit >= 0; bit--) {
      const side = (value >> bit) & 1;
      if (!children[node][side]) {
        children[node][side] = children.length;
        children.push([0, 0]);
        alive.push(0);
      }
      node = children[node][side];
      alive[node] += step;
    }
  };
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] ^ x);
  const low = [];
  const high = [];
  let lowHead = 0;
  let highHead = 0;
  let best = 0;
  let left = 0;
  nums.forEach((x, right) => {
    change(prefix[right], 1);
    while (low.length > lowHead && nums[low[low.length - 1]] >= x) low.pop();
    low.push(right);
    while (high.length > highHead && nums[high[high.length - 1]] <= x) high.pop();
    high.push(right);
    while (nums[high[highHead]] - nums[low[lowHead]] > k) {
      change(prefix[left++], -1);
      if (low[lowHead] < left) lowHead++;
      if (high[highHead] < left) highHead++;
    }
    const target = prefix[right + 1];
    let node = 0;
    let value = 0;
    for (let bit = 14; bit >= 0; bit--) {
      const want = 1 - ((target >> bit) & 1);
      const child = children[node][want];
      if (child && alive[child]) {
        value |= 1 << bit;
        node = child;
      } else node = children[node][1 - want];
    }
    best = Math.max(best, value);
  });
  return best;
}

module.exports = { maxXor };
