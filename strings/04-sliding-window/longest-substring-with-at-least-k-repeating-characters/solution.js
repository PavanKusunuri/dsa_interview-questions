function longestSubstring(s, k) {
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  const rare = Object.keys(count).find((c) => count[c] < k);
  if (rare === undefined) return s.length;
  return Math.max(...s.split(rare).map((part) => longestSubstring(part, k)));
}

module.exports = { longestSubstring };
