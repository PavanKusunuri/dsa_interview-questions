const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function minStable(nums, maxC) {
  const first = [];
  let ending = [];
  nums.forEach((x, i) => {
    const grown = x > 1 ? [[x, i]] : [];
    for (const [value, start] of ending) {
      const g = gcd(value, x);
      if (g <= 1) continue;
      const last = grown[grown.length - 1];
      if (last && last[0] === g) last[1] = Math.min(last[1], start);
      else grown.push([g, start]);
    }
    ending = grown;
    first.push(ending.reduce((low, [, s]) => Math.min(low, s), i + 1));
  });
  const changes = (length) => {
    let used = 0;
    let last = -1;
    first.forEach((start, i) => {
      if (i - Math.max(start, last + 1) + 1 > length) {
        used++;
        last = i;
      }
    });
    return used;
  };
  let low = 0;
  let high = nums.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (changes(mid) <= maxC) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minStable };
