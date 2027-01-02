function numberOfFrequentSubstrings(s, k) {
  const count = new Map();
  let left = 0;
  let total = 0;
  for (const c of s) {
    count.set(c, (count.get(c) ?? 0) + 1);
    while (count.get(c) >= k) {
      count.set(s[left], count.get(s[left]) - 1);
      left++;
    }
    total += left;
  }
  return total;
}

module.exports = { numberOfFrequentSubstrings };
