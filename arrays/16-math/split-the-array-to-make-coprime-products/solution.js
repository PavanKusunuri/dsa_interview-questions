function findValidSplit(nums) {
  const last = new Map();
  const factors = nums.map((x, i) => {
    const found = [];
    for (let p = 2; p * p <= x; p++) {
      if (x % p) continue;
      found.push(p);
      while (x % p === 0) x /= p;
    }
    if (x > 1) found.push(x);
    for (const p of found) last.set(p, i);
    return found;
  });
  let reach = 0;
  for (let i = 0; i + 1 < nums.length; i++) {
    for (const p of factors[i]) reach = Math.max(reach, last.get(p));
    if (reach <= i) return i;
  }
  return -1;
}

module.exports = { findValidSplit };
