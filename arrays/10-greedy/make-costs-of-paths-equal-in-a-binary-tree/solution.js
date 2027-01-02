function minIncrements(n, cost) {
  const path = [...cost];
  let total = 0;
  for (let i = (n >> 1) - 1; i >= 0; i--) {
    const left = path[2 * i + 1];
    const right = path[2 * i + 2];
    total += Math.abs(left - right);
    path[i] += Math.max(left, right);
  }
  return total;
}

module.exports = { minIncrements };
