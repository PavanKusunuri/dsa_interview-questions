class FindSumPairs {
  constructor(nums1, nums2) {
    this.nums1 = nums1;
    this.nums2 = [...nums2];
    this.seen = new Map();
    for (const x of nums2) this.shift(x, 1);
  }

  shift(x, by) {
    this.seen.set(x, (this.seen.get(x) ?? 0) + by);
  }

  add(index, val) {
    this.shift(this.nums2[index], -1);
    this.nums2[index] += val;
    this.shift(this.nums2[index], 1);
  }

  count(tot) {
    return this.nums1.reduce((total, x) => total + (this.seen.get(tot - x) ?? 0), 0);
  }
}

module.exports = { FindSumPairs };
