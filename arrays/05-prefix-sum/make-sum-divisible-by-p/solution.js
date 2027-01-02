function minSubarray(nums, p) {
  const need = nums.reduce((a, b) => (a + b) % p, 0);
  const last = new Map([[0, -1]]);
  let prefix = 0;
  let best = nums.length;
  nums.forEach((x, i) => {
    prefix = (prefix + x) % p;
    last.set(prefix, i);
    const want = (prefix - need + p) % p;
    if (last.has(want)) best = Math.min(best, i - last.get(want));
  });
  return best < nums.length ? best : -1;
}

module.exports = { minSubarray };
