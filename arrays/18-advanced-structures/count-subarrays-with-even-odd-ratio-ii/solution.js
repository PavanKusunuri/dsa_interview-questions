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
function countRatioSubarrays(nums, a, b) {
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + (x % 2 ? -a : b));
  const values = [...new Set(prefix)].sort((p, q) => p - q);
  const tree = new Array(values.length + 1).fill(0);
  let total = 0;
  for (const value of prefix) {
    const rank = values.length - lowerBound(values, value);
    for (let i = rank; i > 0; i &= i - 1) total += tree[i];
    for (let i = rank; i < tree.length; i += i & -i) tree[i]++;
  }
  return total;
}

module.exports = { countRatioSubarrays };
