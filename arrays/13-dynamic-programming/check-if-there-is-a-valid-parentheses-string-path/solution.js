function hasValidPath(grid) {
  const row = new Array(grid[0].length).fill(0n); // bit b set: balance b is reachable
  row[0] = 1n;
  for (const line of grid) {
    let left = 0n;
    line.forEach((ch, c) => {
      const here = row[c] | left;
      left = row[c] = ch === '(' ? here << 1n : here >> 1n;
    });
  }
  return (row[row.length - 1] & 1n) === 1n;
}

module.exports = { hasValidPath };
