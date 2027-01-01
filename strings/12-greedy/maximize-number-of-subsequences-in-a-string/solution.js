function maximumSubsequenceCount(text, pattern) {
  let first = 0;
  let second = 0;
  let total = 0;
  for (const c of text) {
    if (c === pattern[1]) {
      total += first;
      second++;
    }
    if (c === pattern[0]) first++;
  }
  return total + Math.max(first, second);
}

module.exports = { maximumSubsequenceCount };
