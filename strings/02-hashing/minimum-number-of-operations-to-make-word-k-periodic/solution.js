function minimumOperationsToMakeKPeriodic(word, k) {
  const count = new Map();
  let best = 0;
  for (let i = 0; i < word.length; i += k) {
    const block = word.slice(i, i + k);
    count.set(block, (count.get(block) ?? 0) + 1);
    best = Math.max(best, count.get(block));
  }
  return word.length / k - best;
}

module.exports = { minimumOperationsToMakeKPeriodic };
