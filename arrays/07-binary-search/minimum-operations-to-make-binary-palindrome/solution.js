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
function minOperations(nums) {
  const limit = 2 * Math.max(...nums) + 1;
  const found = [];
  for (let x = 1; x <= limit; x++) {
    const bits = x.toString(2);
    if (bits === [...bits].reverse().join('')) found.push(x);
  }
  return nums.map((x) => {
    const i = lowerBound(found, x);
    return Math.min(...found.slice(Math.max(i - 1, 0), i + 1).map((p) => Math.abs(x - p)));
  });
}

module.exports = { minOperations };
