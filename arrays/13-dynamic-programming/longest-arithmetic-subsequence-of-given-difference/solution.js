function longestSubsequence(arr, difference) {
  const best = new Map();
  let longest = 0;
  for (const x of arr) {
    const length = (best.get(x - difference) ?? 0) + 1;
    best.set(x, length);
    longest = Math.max(longest, length);
  }
  return longest;
}

module.exports = { longestSubsequence };
