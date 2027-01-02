function uniquePathsWithObstacles(obstacleGrid) {
  const row = new Array(obstacleGrid[0].length).fill(0);
  row[0] = 1;
  for (const line of obstacleGrid) {
    line.forEach((blocked, c) => {
      if (blocked) row[c] = 0;
      else if (c) row[c] += row[c - 1];
    });
  }
  return row[row.length - 1];
}

module.exports = { uniquePathsWithObstacles };
