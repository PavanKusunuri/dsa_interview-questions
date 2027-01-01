function longestDecomposition(text) {
  const n = text.length;
  let chunks = 0;
  let start = 0;
  for (let end = 1; end <= Math.floor(n / 2); end++) {
    if (text.slice(start, end) === text.slice(n - end, n - start)) {
      chunks += 2;
      start = end;
    }
  }
  return chunks + (start * 2 < n ? 1 : 0);
}

module.exports = { longestDecomposition };
