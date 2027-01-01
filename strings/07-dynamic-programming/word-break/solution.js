function wordBreak(s, wordDict) {
  const words = new Set(wordDict);
  const longest = Math.max(0, ...wordDict.map((w) => w.length));
  const ok = [true, ...new Array(s.length).fill(false)];
  for (let i = 1; i <= s.length; i++) {
    for (let j = Math.max(0, i - longest); j < i && !ok[i]; j++) {
      ok[i] = ok[j] && words.has(s.slice(j, i));
    }
  }
  return ok[s.length];
}

module.exports = { wordBreak };
