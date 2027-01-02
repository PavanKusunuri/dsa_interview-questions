class SparseVector {
  constructor(nums) {
    this.entries = new Map();
    nums.forEach((x, i) => x && this.entries.set(i, x));
  }

  dotProduct(vec) {
    // the tests pass the other vector as a plain array
    const other = Array.isArray(vec) ? new SparseVector(vec) : vec;
    let [small, large] = [this.entries, other.entries];
    if (small.size > large.size) [small, large] = [large, small];
    let total = 0;
    for (const [i, x] of small) total += x * (large.get(i) ?? 0);
    return total;
  }
}

module.exports = { SparseVector };
