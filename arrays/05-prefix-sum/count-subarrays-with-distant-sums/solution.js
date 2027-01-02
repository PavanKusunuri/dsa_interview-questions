// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function distantSubarrays(nums, goal, k) {
  if (!k) return (nums.length * (nums.length + 1)) / 2;
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  const values = [...new Set(prefix)].sort((a, b) => a - b);
  const tree = new Array(values.length + 1).fill(0);
  const below = (i) => {
    let found = 0;
    for (; i > 0; i &= i - 1) found += tree[i];
    return found;
  };
  let total = 0;
  prefix.forEach((p, seen) => {
    total += seen - below(lowerBound(values, p - goal + k));
    total += below(upperBound(values, p - goal - k));
    for (let i = lowerBound(values, p) + 1; i < tree.length; i += i & -i) tree[i]++;
  });
  return total;
}

module.exports = { distantSubarrays };
