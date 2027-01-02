function maxOperations(nums, k) {
  const waiting = new Map();
  let pairs = 0;
  for (const x of nums) {
    if (waiting.get(k - x) > 0) {
      waiting.set(k - x, waiting.get(k - x) - 1);
      pairs++;
    } else waiting.set(x, (waiting.get(x) ?? 0) + 1);
  }
  return pairs;
}

module.exports = { maxOperations };
