function minCostColorful(colors, neededTime) {
  let total = 0;
  let keep = 0;
  for (let i = 0; i < colors.length; i++) {
    if (i && colors[i] === colors[i - 1]) {
      total += Math.min(keep, neededTime[i]);
      keep = Math.max(keep, neededTime[i]);
    } else keep = neededTime[i];
  }
  return total;
}

module.exports = { minCostColorful };
