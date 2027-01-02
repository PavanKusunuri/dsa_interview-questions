function longestConsecutive(nums) {
  const values = new Set(nums);
  let best = 0;
  for (const x of values) {
    if (values.has(x - 1)) continue;
    let end = x;
    while (values.has(end + 1)) end++;
    best = Math.max(best, end - x + 1);
  }
  return best;
}

module.exports = { longestConsecutive };
