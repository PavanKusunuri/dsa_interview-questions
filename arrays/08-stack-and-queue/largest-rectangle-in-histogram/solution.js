function largestRectangleArea(heights) {
  const stack = [-1];
  let best = 0;
  for (let i = 0; i <= heights.length; i++) {
    const h = i < heights.length ? heights[i] : 0;
    while (stack.length > 1 && heights[stack[stack.length - 1]] >= h) {
      const height = heights[stack.pop()];
      best = Math.max(best, height * (i - stack[stack.length - 1] - 1));
    }
    stack.push(i);
  }
  return best;
}

module.exports = { largestRectangleArea };
