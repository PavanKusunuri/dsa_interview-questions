function bestRotation(nums) {
  const n = nums.length;
  const change = new Array(n).fill(0);
  nums.forEach((x, i) => change[(i - x + 1 + n) % n]--);
  let score = 0;
  let best = 0;
  let at = 0;
  for (let k = 1; k < n; k++) {
    score += change[k] + 1;
    if (score > best) {
      best = score;
      at = k;
    }
  }
  return at;
}

module.exports = { bestRotation };
