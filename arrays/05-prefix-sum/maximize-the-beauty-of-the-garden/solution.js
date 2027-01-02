function maximumBeauty(flowers) {
  const positive = [0];
  for (const x of flowers) positive.push(positive[positive.length - 1] + Math.max(x, 0));
  const first = new Map();
  let best = -Infinity;
  flowers.forEach((x, i) => {
    if (first.has(x)) best = Math.max(best, 2 * x + positive[i] - positive[first.get(x) + 1]);
    else first.set(x, i);
  });
  return best;
}

module.exports = { maximumBeauty };
