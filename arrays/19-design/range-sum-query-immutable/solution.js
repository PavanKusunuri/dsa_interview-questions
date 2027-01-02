class NumArray {
  constructor(nums) {
    this.prefix = [0];
    for (const x of nums) this.prefix.push(this.prefix[this.prefix.length - 1] + x);
  }

  sumRange(left, right) {
    return this.prefix[right + 1] - this.prefix[left];
  }
}

module.exports = { NumArray };
