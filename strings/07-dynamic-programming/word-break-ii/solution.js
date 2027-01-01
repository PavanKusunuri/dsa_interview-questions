function wordBreakSentences(s, wordDict) {
  const words = new Set(wordDict);
  const memo = new Map();
  const solve = (i) => {
    if (i === s.length) return [''];
    if (memo.has(i)) return memo.get(i);
    const sentences = [];
    for (let end = i + 1; end <= s.length; end++) {
      const word = s.slice(i, end);
      if (!words.has(word)) continue;
      for (const rest of solve(end)) sentences.push(rest ? `${word} ${rest}` : word);
    }
    memo.set(i, sentences);
    return sentences;
  };
  return solve(0);
}

module.exports = { wordBreakSentences };
