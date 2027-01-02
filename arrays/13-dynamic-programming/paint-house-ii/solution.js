function minCostKColors(costs) {
  let first = 0;
  let second = 0;
  let bestColour = -1;
  for (const row of costs) {
    let low = Infinity;
    let next = Infinity;
    let colour = -1;
    row.forEach((cost, c) => {
      const total = cost + (c === bestColour ? second : first);
      if (total < low) {
        next = low;
        low = total;
        colour = c;
      } else if (total < next) next = total;
    });
    [first, second, bestColour] = [low, next, colour];
  }
  return first;
}

module.exports = { minCostKColors };
