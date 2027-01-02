function sumFourDivisors(nums) {
  let total = 0;
  for (const x of nums) {
    const found = new Set();
    for (let d = 1; d * d <= x && found.size <= 4; d++) {
      if (x % d === 0) found.add(d).add(x / d);
    }
    if (found.size === 4) for (const d of found) total += d;
  }
  return total;
}

module.exports = { sumFourDivisors };
