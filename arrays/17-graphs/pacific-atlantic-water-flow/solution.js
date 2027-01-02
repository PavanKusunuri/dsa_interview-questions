function pacificAtlantic(heights) {
  const rows = heights.length;
  const cols = heights[0].length;
  const reach = (starts) => {
    const seen = new Set(starts.map(([r, c]) => r * cols + c));
    const stack = [...starts];
    while (stack.length) {
      const [r, c] = stack.pop();
      for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (i >= 0 && i < rows && j >= 0 && j < cols && !seen.has(i * cols + j) && heights[i][j] >= heights[r][c]) {
          seen.add(i * cols + j);
          stack.push([i, j]);
        }
      }
    }
    return seen;
  };
  const top = Array.from({ length: cols }, (_, c) => [0, c]);
  const left = Array.from({ length: rows }, (_, r) => [r, 0]);
  const pacific = reach([...top, ...left]);
  const atlantic = reach([...top.map(([, c]) => [rows - 1, c]), ...left.map(([r]) => [r, cols - 1])]);
  return [...pacific].filter((k) => atlantic.has(k)).map((k) => [Math.floor(k / cols), k % cols]);
}

module.exports = { pacificAtlantic };
