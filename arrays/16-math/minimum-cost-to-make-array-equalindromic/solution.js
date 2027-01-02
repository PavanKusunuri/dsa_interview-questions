function minimumCost(nums) {
  const s = [...nums].sort((a, b) => a - b);
  const nearest = (x, step) => {
    while (String(x) !== [...String(x)].reverse().join('')) x += step;
    return x;
  };
  const cost = (p) => s.reduce((total, v) => total + Math.abs(v - p), 0);
  const median = s[s.length >> 1];
  return Math.min(cost(nearest(median, -1)), cost(nearest(median, 1)));
}

module.exports = { minimumCost };
