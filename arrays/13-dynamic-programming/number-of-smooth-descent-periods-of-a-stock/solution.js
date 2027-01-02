function getDescentPeriods(prices) {
  let total = 0;
  let run = 0;
  prices.forEach((p, i) => {
    run = i && prices[i - 1] - p === 1 ? run + 1 : 1;
    total += run;
  });
  return total;
}

module.exports = { getDescentPeriods };
