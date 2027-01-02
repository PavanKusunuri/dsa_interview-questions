function putMarbles(weights, k) {
  const cuts = weights.slice(1).map((w, i) => w + weights[i]).sort((a, b) => a - b);
  let total = 0;
  for (let i = 0; i < k - 1; i++) total += cuts[cuts.length - 1 - i] - cuts[i];
  return total;
}

module.exports = { putMarbles };
