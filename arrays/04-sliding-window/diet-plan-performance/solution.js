function dietPlanPerformance(calories, k, lower, upper) {
  let total = 0;
  let points = 0;
  calories.forEach((c, i) => {
    total += c;
    if (i < k - 1) return;
    if (total > upper) points++;
    if (total < lower) points--;
    total -= calories[i - k + 1];
  });
  return points;
}

module.exports = { dietPlanPerformance };
