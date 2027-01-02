function colorRed(n) {
  const result = [[1, 1]];
  for (let row = n, step = 0; row > 1; row--, step++) {
    const kind = step % 4;
    if (kind === 1) result.push([row, 2]);
    else if (kind === 3) result.push([row, 1]);
    else for (let j = kind ? 3 : 1; j < 2 * row; j += 2) result.push([row, j]);
  }
  return result;
}

module.exports = { colorRed };
