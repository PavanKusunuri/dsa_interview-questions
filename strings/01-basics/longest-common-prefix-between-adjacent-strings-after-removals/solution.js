function longestCommonPrefixNeighbours(words) {
  const common = (a, b) => {
    let length = 0;
    while (length < a.length && length < b.length && a[length] === b[length]) length++;
    return length;
  };
  const n = words.length;
  const pair = words.slice(1).map((w, i) => common(words[i], w));
  const before = new Array(n).fill(0);
  const after = new Array(n + 1).fill(0);
  for (let i = 1; i < n; i++) before[i] = Math.max(before[i - 1], pair[i - 1]);
  for (let i = n - 2; i >= 0; i--) after[i] = Math.max(after[i + 1], pair[i]);
  return words.map((_, i) => {
    const left = i ? before[i - 1] : 0;
    const joined = i > 0 && i < n - 1 ? common(words[i - 1], words[i + 1]) : 0;
    return Math.max(left, after[i + 1], joined);
  });
}

module.exports = { longestCommonPrefixNeighbours };
