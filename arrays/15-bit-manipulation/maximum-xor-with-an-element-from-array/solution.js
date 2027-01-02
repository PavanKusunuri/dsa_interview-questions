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
function maximizeXor(nums, queries) {
  const s = [...nums].sort((a, b) => a - b);
  return queries.map(([x, limit]) => {
    if (s[0] > limit) return -1;
    let chosen = 0;
    for (let bit = 29; bit >= 0; bit--) {
      const want = chosen | (((~x >> bit) & 1) << bit);
      const i = lowerBound(s, want);
      if (i < s.length && s[i] < want + (1 << bit) && s[i] <= limit) chosen = want;
      else chosen = want ^ (1 << bit);
    }
    return chosen ^ x;
  });
}

module.exports = { maximizeXor };
