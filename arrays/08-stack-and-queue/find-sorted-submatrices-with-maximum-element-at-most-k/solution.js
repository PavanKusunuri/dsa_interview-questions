function countSubmatrices(grid, k) {
  const width = grid.map((row) => {
    let run = 0;
    return row.map((x, c) => {
      run = x > k ? 0 : run && row[c - 1] >= x ? run + 1 : 1;
      return run;
    });
  });
  let total = 0;
  for (let c = 0; c < grid[0].length; c++) {
    const stack = [];
    let running = 0;
    for (let r = 0; r < grid.length; r++) {
      const w = width[r][c];
      let rows = 1;
      while (stack.length && stack[stack.length - 1][0] >= w) {
        const [other, times] = stack.pop();
        running -= other * times;
        rows += times;
      }
      stack.push([w, rows]);
      running += w * rows;
      total += running;
    }
  }
  return total;
}

module.exports = { countSubmatrices };
