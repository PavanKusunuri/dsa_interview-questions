function largestPerimeter(nums) {
  let total = 0;
  let best = -1;
  for (const x of [...nums].sort((a, b) => a - b)) {
    if (total > x) best = total + x;
    total += x;
  }
  return best;
}

module.exports = { largestPerimeter };
