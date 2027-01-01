function substringsWithFrequency(s, k) {
  const count = {};
  let left = 0;
  let total = 0;
  for (const c of s) {
    count[c] = (count[c] ?? 0) + 1;
    while (count[c] === k) count[s[left++]]--;
    total += left;
  }
  return total;
}

module.exports = { substringsWithFrequency };
