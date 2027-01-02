function seePeople(heights) {
  const m = heights.length;
  const n = heights[0].length;
  const result = heights.map((row) => row.map(() => 0));
  const lines = [];
  for (let r = 0; r < m; r++) lines.push(Array.from({ length: n }, (_, c) => [r, c]));
  for (let c = 0; c < n; c++) lines.push(Array.from({ length: m }, (_, r) => [r, c]));
  for (const line of lines) {
    const stack = [];
    for (let i = line.length - 1; i >= 0; i--) {
      const [r, c] = line[i];
      const h = heights[r][c];
      while (stack.length && stack[stack.length - 1] < h) {
        stack.pop();
        result[r][c]++;
      }
      if (stack.length) {
        result[r][c]++;
        if (stack[stack.length - 1] === h) stack.pop();
      }
      stack.push(h);
    }
  }
  return result;
}

module.exports = { seePeople };
