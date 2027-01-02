function findPattern(stream, pattern) {
  // LeetCode passes an InfiniteStream; the tests pass an array of bits
  let position = 0;
  const read = Array.isArray(stream) ? () => stream[position++] : () => stream.next();
  const m = pattern.length;
  const fail = new Array(m).fill(0);
  for (let i = 1, k = 0; i < m; i++) {
    while (k && pattern[i] !== pattern[k]) k = fail[k - 1];
    if (pattern[i] === pattern[k]) k++;
    fail[i] = k;
  }
  let matched = 0;
  for (let index = 1; ; index++) {
    const bit = read();
    while (matched && bit !== pattern[matched]) matched = fail[matched - 1];
    if (bit === pattern[matched]) matched++;
    if (matched === m) return index - m;
  }
}

module.exports = { findPattern };
