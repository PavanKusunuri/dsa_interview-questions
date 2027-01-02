function maximalRectangle(matrix) {
  const heights = new Array(matrix[0].length + 1).fill(0);
  let best = 0;
  for (const row of matrix) {
    row.forEach((value, c) => (heights[c] = value === '1' ? heights[c] + 1 : 0));
    const stack = [-1];
    heights.forEach((h, i) => {
      while (stack.length > 1 && heights[stack[stack.length - 1]] >= h) {
        const height = heights[stack.pop()];
        best = Math.max(best, height * (i - stack[stack.length - 1] - 1));
      }
      stack.push(i);
    });
  }
  return best;
}

module.exports = { maximalRectangle };
