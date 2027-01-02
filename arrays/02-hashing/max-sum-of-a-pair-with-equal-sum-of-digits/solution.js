function maximumSum(nums) {
  const top = new Map();
  let best = -1;
  for (const x of nums) {
    let key = 0;
    for (let rest = x; rest; rest = Math.floor(rest / 10)) key += rest % 10;
    if (top.has(key)) best = Math.max(best, top.get(key) + x);
    top.set(key, Math.max(x, top.get(key) ?? 0));
  }
  return best;
}

module.exports = { maximumSum };
