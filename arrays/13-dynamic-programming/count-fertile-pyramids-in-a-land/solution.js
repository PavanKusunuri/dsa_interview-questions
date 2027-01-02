function countPyramids(grid) {
  const count = (rows) => {
    let total = 0;
    let below = new Array(rows[0].length).fill(0);
    for (const row of rows) {
      const current = new Array(row.length).fill(0);
      row.forEach((v, c) => {
        if (!v) return;
        current[c] = 1;
        if (c > 0 && c < row.length - 1) current[c] += Math.min(below[c - 1], below[c], below[c + 1]);
        total += current[c] - 1;
      });
      below = current;
    }
    return total;
  };
  return count([...grid].reverse()) + count(grid);
}

module.exports = { countPyramids };
