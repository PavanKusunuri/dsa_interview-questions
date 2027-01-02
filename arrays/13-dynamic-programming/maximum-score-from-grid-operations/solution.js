function maximumScore(grid) {
  const n = grid.length;
  const columns = grid[0].map((_, c) => {
    const prefix = [0];
    for (const row of grid) prefix.push(prefix[prefix.length - 1] + row[c]);
    return prefix;
  });
  let pick = new Array(n + 1).fill(0);
  let skip = new Array(n + 1).fill(0);
  for (let c = 1; c < n; c++) {
    const newPick = new Array(n + 1).fill(0);
    const newSkip = new Array(n + 1).fill(0);
    for (let now = 0; now <= n; now++) {
      for (let before = 0; before <= n; before++) {
        if (now > before) {
          const value = skip[before] + columns[c - 1][now] - columns[c - 1][before];
          newPick[now] = Math.max(newPick[now], value);
          newSkip[now] = Math.max(newSkip[now], value);
        } else {
          newPick[now] = Math.max(newPick[now], pick[before] + columns[c][before] - columns[c][now]);
          newSkip[now] = Math.max(newSkip[now], pick[before]);
        }
      }
    }
    pick = newPick;
    skip = newSkip;
  }
  return Math.max(...pick);
}

module.exports = { maximumScore };
