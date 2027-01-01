function getWordsInLongestSubsequence(words, groups) {
  const n = words.length;
  const length = new Array(n).fill(1);
  const parent = new Array(n).fill(-1);
  const oneApart = (a, b) => a.length === b.length && [...a].filter((c, i) => c !== b[i]).length === 1;
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (groups[i] !== groups[j] && length[j] + 1 > length[i] && oneApart(words[i], words[j])) {
        length[i] = length[j] + 1;
        parent[i] = j;
      }
    }
    if (length[i] > length[best]) best = i;
  }
  const chain = [];
  for (let i = best; i >= 0; i = parent[i]) chain.push(words[i]);
  return chain.reverse();
}

module.exports = { getWordsInLongestSubsequence };
