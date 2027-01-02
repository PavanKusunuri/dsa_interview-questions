function maxScore(nums) {
  let total = 0;
  let count = 0;
  for (const x of [...nums].sort((a, b) => b - a)) {
    total += x;
    if (total <= 0) break;
    count++;
  }
  return count;
}

module.exports = { maxScore };
