function getMaximumConsecutive(coins) {
  let reach = 1;
  for (const coin of [...coins].sort((a, b) => a - b)) {
    if (coin > reach) break;
    reach += coin;
  }
  return reach;
}

module.exports = { getMaximumConsecutive };
