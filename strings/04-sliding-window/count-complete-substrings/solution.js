function countCompleteSubstrings(word, k) {
  const codes = [...word].map((c) => c.charCodeAt(0) - 97);
  const count = (from, to) => {
    let total = 0;
    for (let distinct = 1; distinct <= 26 && distinct * k <= to - from; distinct++) {
      const size = distinct * k;
      const freq = new Array(26).fill(0);
      let exact = 0;
      for (let i = from; i < to; i++) {
        const c = codes[i];
        exact += (freq[c] === k - 1 ? 1 : 0) - (freq[c] === k ? 1 : 0);
        freq[c]++;
        if (i - from >= size) {
          const old = codes[i - size];
          exact += (freq[old] === k + 1 ? 1 : 0) - (freq[old] === k ? 1 : 0);
          freq[old]--;
        }
        if (i - from >= size - 1 && exact === distinct) total++;
      }
    }
    return total;
  };
  let start = 0;
  let total = 0;
  for (let i = 1; i <= codes.length; i++) {
    if (i === codes.length || Math.abs(codes[i] - codes[i - 1]) > 2) {
      total += count(start, i);
      start = i;
    }
  }
  return total;
}

module.exports = { countCompleteSubstrings };
