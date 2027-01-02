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
function resultArray(nums) {
  const values = [...new Set(nums)].sort((a, b) => a - b);
  const m = values.length;
  const trees = [new Array(m + 1).fill(0), new Array(m + 1).fill(0)];
  const arrays = [[], []];
  const put = (side, x) => {
    arrays[side].push(x);
    for (let i = lowerBound(values, x) + 1; i <= m; i += i & -i) trees[side][i]++;
  };
  const greater = (side, x) => {
    let below = 0;
    for (let i = lowerBound(values, x) + 1; i > 0; i &= i - 1) below += trees[side][i];
    return arrays[side].length - below;
  };
  put(0, nums[0]);
  put(1, nums[1]);
  for (const x of nums.slice(2)) {
    const a = greater(0, x);
    const b = greater(1, x);
    if (a !== b) put(a > b ? 0 : 1, x);
    else put(arrays[0].length <= arrays[1].length ? 0 : 1, x);
  }
  return [...arrays[0], ...arrays[1]];
}

module.exports = { resultArray };
