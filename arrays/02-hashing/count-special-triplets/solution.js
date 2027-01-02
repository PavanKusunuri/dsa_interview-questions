function specialTriplets(nums) {
  const right = new Map();
  for (const x of nums) right.set(x, (right.get(x) ?? 0) + 1);
  const left = new Map();
  let total = 0;
  for (const x of nums) {
    right.set(x, right.get(x) - 1);
    total = (total + (left.get(2 * x) ?? 0) * (right.get(2 * x) ?? 0)) % 1000000007;
    left.set(x, (left.get(x) ?? 0) + 1);
  }
  return total;
}

module.exports = { specialTriplets };
