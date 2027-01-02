function maxHappyGroups(batchSize, groups) {
  const counts = new Array(batchSize).fill(0);
  for (const g of groups) counts[g % batchSize]++;
  let happy = counts[0];
  counts[0] = 0;
  for (let r = 1; r < batchSize - r; r++) {
    // complementary pairs first
    const pairs = Math.min(counts[r], counts[batchSize - r]);
    happy += pairs;
    counts[r] -= pairs;
    counts[batchSize - r] -= pairs;
  }
  const memo = new Map();
  const best = (used) => {
    const key = `${counts.join()}|${used}`;
    if (memo.has(key)) return memo.get(key);
    let result = 0;
    for (let r = 1; r < batchSize; r++) {
      if (!counts[r]) continue;
      counts[r]--;
      result = Math.max(result, (used === 0 ? 1 : 0) + best((used + r) % batchSize));
      counts[r]++;
    }
    memo.set(key, result);
    return result;
  };
  return happy + best(0);
}

module.exports = { maxHappyGroups };
