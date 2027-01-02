function probabilityOfHeads(prob, target) {
  const ways = new Array(target + 1).fill(0);
  ways[0] = 1;
  for (const p of prob) {
    for (let k = target; k > 0; k--) ways[k] = ways[k] * (1 - p) + ways[k - 1] * p;
    ways[0] *= 1 - p;
  }
  return ways[target];
}

module.exports = { probabilityOfHeads };
