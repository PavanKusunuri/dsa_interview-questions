function minAbsoluteDifference(nums) {
  const last = [-1, -1, -1];
  let best = -1;
  nums.forEach((x, i) => {
    if (!x) return;
    last[x] = i;
    const other = last[3 - x];
    if (other >= 0 && (best < 0 || i - other < best)) best = i - other;
  });
  return best;
}

module.exports = { minAbsoluteDifference };
