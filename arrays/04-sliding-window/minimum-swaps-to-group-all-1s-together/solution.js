function minSwaps(data) {
  const ones = data.reduce((a, b) => a + b, 0);
  let inside = 0;
  for (let i = 0; i < ones; i++) inside += data[i];
  let best = inside;
  for (let i = ones; i < data.length; i++) {
    inside += data[i] - data[i - ones];
    best = Math.max(best, inside);
  }
  return ones - best;
}

module.exports = { minSwaps };
