function maxCount(banned, n, maxSum) {
  const bad = new Set(banned);
  let count = 0;
  let total = 0;
  for (let x = 1; x <= n; x++) {
    if (bad.has(x)) continue;
    total += x;
    if (total > maxSum) break;
    count++;
  }
  return count;
}

module.exports = { maxCount };
