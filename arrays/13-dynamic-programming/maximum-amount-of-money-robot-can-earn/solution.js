function maximumAmount(coins) {
  const above = new Array(coins[0].length).fill(null);
  coins.forEach((row, r) => {
    let left = null;
    row.forEach((v, c) => {
      let before;
      if (r === 0 && c === 0) before = [0, -Infinity, -Infinity];
      else if (!left) before = above[c];
      else if (!above[c]) before = left;
      else before = left.map((x, i) => Math.max(x, above[c][i]));
      const here = before.map((x) => x + v);
      if (v < 0) {
        here[1] = Math.max(here[1], before[0]);
        here[2] = Math.max(here[2], before[1]);
      }
      above[c] = left = here;
    });
  });
  return Math.max(...above[above.length - 1]);
}

module.exports = { maximumAmount };
