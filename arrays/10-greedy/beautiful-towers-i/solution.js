function maximumSumOfHeights(heights) {
  let best = 0;
  for (let peak = 0; peak < heights.length; peak++) {
    let total = heights[peak];
    for (const step of [-1, 1]) {
      let low = heights[peak];
      for (let i = peak + step; i >= 0 && i < heights.length; i += step) {
        low = Math.min(low, heights[i]);
        total += low;
      }
    }
    best = Math.max(best, total);
  }
  return best;
}

module.exports = { maximumSumOfHeights };
