function minCost(startPos, homePos, rowCosts, colCosts) {
  const along = (costs, a, b) => {
    let total = 0;
    while (a !== b) {
      a += a < b ? 1 : -1;
      total += costs[a];
    }
    return total;
  };
  return along(rowCosts, startPos[0], homePos[0]) + along(colCosts, startPos[1], homePos[1]);
}

module.exports = { minCost };
