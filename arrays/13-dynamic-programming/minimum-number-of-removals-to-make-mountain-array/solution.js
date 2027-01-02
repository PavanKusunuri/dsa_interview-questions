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
function minimumMountainRemovals(nums) {
  const lengths = (values) => {
    const tails = [];
    return values.map((x) => {
      const i = lowerBound(tails, x);
      tails[i] = x;
      return i + 1;
    });
  };
  const up = lengths(nums);
  const down = lengths([...nums].reverse()).reverse();
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    if (up[i] > 1 && down[i] > 1) best = Math.max(best, up[i] + down[i] - 1);
  }
  return nums.length - best;
}

module.exports = { minimumMountainRemovals };
