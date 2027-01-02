class Fenwick {
  constructor(n) {
    this.tree = new Array(n + 1).fill(0);
  }

  add(i, delta) {
    for (i++; i < this.tree.length; i += i & -i) this.tree[i] += delta;
  }

  // sum of the first i values
  sum(i) {
    let total = 0;
    for (; i > 0; i -= i & -i) total += this.tree[i];
    return total;
  }
}
function countSmaller(nums) {
  const values = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map(values.map((v, i) => [v, i]));
  const tree = new Fenwick(values.length);
  const result = new Array(nums.length);
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] = tree.sum(rank.get(nums[i]));
    tree.add(rank.get(nums[i]), 1);
  }
  return result;
}

module.exports = { countSmaller };
