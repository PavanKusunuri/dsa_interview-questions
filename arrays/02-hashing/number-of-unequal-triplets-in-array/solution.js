function unequalTriplets(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  let before = 0;
  let total = 0;
  for (const c of count.values()) {
    total += before * c * (nums.length - before - c);
    before += c;
  }
  return total;
}

module.exports = { unequalTriplets };
