function largestNumber(cost, target) {
  const length = new Array(target + 1).fill(-Infinity);
  length[0] = 0;
  for (let t = 1; t <= target; t++) {
    for (const c of cost) if (c <= t) length[t] = Math.max(length[t], length[t - c] + 1);
  }
  if (length[target] < 0) return '0';
  let digits = '';
  for (let d = 9; d > 0; d--) {
    const c = cost[d - 1];
    while (target >= c && length[target - c] === length[target] - 1) {
      digits += d;
      target -= c;
    }
  }
  return digits;
}

module.exports = { largestNumber };
