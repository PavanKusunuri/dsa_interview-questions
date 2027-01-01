function maxScoreWords(words, letters, score) {
  const available = new Array(26).fill(0);
  for (const c of letters) available[c.charCodeAt(0) - 97]++;
  const dfs = (i) => {
    if (i === words.length) return 0;
    let best = dfs(i + 1);
    let ok = true;
    let gain = 0;
    for (const c of words[i]) {
      const k = c.charCodeAt(0) - 97;
      if (--available[k] < 0) ok = false;
      gain += score[k];
    }
    if (ok) best = Math.max(best, gain + dfs(i + 1));
    for (const c of words[i]) available[c.charCodeAt(0) - 97]++;
    return best;
  };
  return dfs(0);
}

module.exports = { maxScoreWords };
