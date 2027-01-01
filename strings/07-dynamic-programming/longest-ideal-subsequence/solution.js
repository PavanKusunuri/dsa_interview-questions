function longestIdealString(s, k) {
  const best = new Array(26).fill(0);
  for (const c of s) {
    const i = c.charCodeAt(0) - 97;
    best[i] = 1 + Math.max(...best.slice(Math.max(0, i - k), i + k + 1));
  }
  return Math.max(...best);
}

module.exports = { longestIdealString };
