function numMagicSquaresInside(grid) {
  const magic = (r, c) => {
    const s = [0, 1, 2].map((i) => grid[r + i].slice(c, c + 3));
    if (s.flat().sort((a, b) => a - b).join() !== '1,2,3,4,5,6,7,8,9') return false;
    const lines = [...s, ...[0, 1, 2].map((j) => s.map((row) => row[j]))];
    lines.push([s[0][0], s[1][1], s[2][2]], [s[0][2], s[1][1], s[2][0]]);
    return lines.every((line) => line[0] + line[1] + line[2] === 15);
  };
  let count = 0;
  for (let r = 0; r + 2 < grid.length; r++) {
    for (let c = 0; c + 2 < grid[0].length; c++) if (grid[r + 1][c + 1] === 5 && magic(r, c)) count++;
  }
  return count;
}

module.exports = { numMagicSquaresInside };
