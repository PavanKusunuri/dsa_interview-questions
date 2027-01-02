function rearrangeArray(nums) {
  const seen = new Map();
  const keyed = nums.map((x) => {
    const copy = seen.get(x) ?? 0;
    seen.set(x, copy + 1);
    return [copy, x];
  });
  return keyed.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((pair) => pair[1]);
}

module.exports = { rearrangeArray };
