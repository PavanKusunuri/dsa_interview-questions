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
class NumArray {
  constructor(nums) {
    this.nums = new Array(nums.length).fill(0);
    this.tree = new Fenwick(nums.length);
    nums.forEach((x, i) => this.update(i, x));
  }

  update(index, val) {
    this.tree.add(index, val - this.nums[index]);
    this.nums[index] = val;
  }

  sumRange(left, right) {
    return this.tree.sum(right + 1) - this.tree.sum(left);
  }
}

module.exports = { NumArray };
