function minDifference(nums) {
  const n = nums.length;
  let base = 0;
  const gaps = [];
  let lowEnd = Infinity;
  let highEnd = -Infinity;
  for (let i = 0; i < n; ) {
    if (nums[i] !== -1) {
      if (i && nums[i - 1] !== -1) base = Math.max(base, Math.abs(nums[i] - nums[i - 1]));
      i++;
      continue;
    }
    let j = i;
    while (j < n && nums[j] === -1) j++;
    const ends = [];
    if (i) ends.push(nums[i - 1]);
    if (j < n) ends.push(nums[j]);
    gaps.push([ends, j - i]);
    for (const e of ends) {
      lowEnd = Math.min(lowEnd, e);
      highEnd = Math.max(highEnd, e);
    }
    i = j;
  }
  if (highEnd < 0) return base;
  const fits = (d) => {
    const x = lowEnd + d;
    const y = highEnd - d;
    const near = (a, b) => Math.abs(a - b) <= d;
    return gaps.every(([ends, length]) => {
      if (ends.every((e) => near(e, x)) || ends.every((e) => near(e, y))) return true;
      if (length < 2 || ends.length < 2 || !near(x, y)) return false;
      const [a, b] = ends;
      return (near(a, x) && near(b, y)) || (near(a, y) && near(b, x));
    });
  };
  let low = base;
  let high = 1e9;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (fits(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minDifference };
