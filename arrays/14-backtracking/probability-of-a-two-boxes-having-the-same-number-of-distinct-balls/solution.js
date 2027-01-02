function getProbability(balls) {
  const half = balls.reduce((a, b) => a + b, 0) / 2;
  const choose = (n, k) => {
    let result = 1;
    for (let i = 1; i <= k; i++) result = (result * (n - k + i)) / i;
    return result;
  };
  const count = (i, taken, difference) => {
    if (i === balls.length) return taken === half && difference === 0 ? 1 : 0;
    let total = 0;
    for (let a = 0; a <= Math.min(balls[i], half - taken); a++) {
      const change = (a > 0 ? 1 : 0) - (a < balls[i] ? 1 : 0);
      total += choose(balls[i], a) * count(i + 1, taken + a, difference + change);
    }
    return total;
  };
  return count(0, 0, 0) / choose(2 * half, half);
}

module.exports = { getProbability };
