function makeParityAlternating(nums) {
  const n = nums.length;
  if (n === 1) return [0, 0];
  let low = Infinity;
  let high = -Infinity;
  for (const x of nums) {
    low = Math.min(low, x);
    high = Math.max(high, x);
  }
  const solve = (start) => {
    let changes = 0;
    let bottom = Infinity;
    let top = -Infinity;
    nums.forEach((x, i) => {
      let value = x;
      if (Math.abs(x + i + start) % 2) {
        changes++;
        if (low < x && x < high) return;
        value += x === low ? 1 : -1;
      }
      bottom = Math.min(bottom, value);
      top = Math.max(top, value);
    });
    return [changes, Math.max(top - bottom, 1)];
  };
  const a = solve(0);
  const b = solve(1);
  return a[0] < b[0] || (a[0] === b[0] && a[1] <= b[1]) ? a : b;
}

module.exports = { makeParityAlternating };
