function maxEqualFreq(nums) {
  const count = new Map();
  const groups = new Array(nums.length + 2).fill(0);
  let top = 0;
  let best = 0;
  nums.forEach((x, index) => {
    const old = count.get(x) ?? 0;
    if (old) groups[old]--;
    count.set(x, old + 1);
    groups[old + 1]++;
    top = Math.max(top, old + 1);
    const i = index + 1;
    if (top === 1 || top * groups[top] === i - 1 || ((top - 1) * (groups[top - 1] + 1) === i - 1 && groups[top] === 1)) {
      best = i;
    }
  });
  return best;
}

module.exports = { maxEqualFreq };
